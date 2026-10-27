import { NextRequest, NextResponse } from "next/server";
import {
  verifyCredentials,
  verifySessionToken,
  revokeSessionToken,
  updateCredentials,
  getCMSStore,
  saveCMSStore,
} from "@/lib/cms-server";

function extractToken(req: NextRequest): string | undefined {
  const cookieToken = req.cookies.get("admin_session")?.value;
  if (cookieToken) return cookieToken;

  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }

  const customHeader = req.headers.get("x-admin-token");
  if (customHeader) return customHeader.trim();

  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "login";
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "client-root";

    if (action === "login") {
      const { username, password } = body;
      if (!username || !password) {
        return NextResponse.json(
          { error: "Username dan password wajib diisi." },
          { status: 400 }
        );
      }

      const res = verifyCredentials(username, password, clientIp);
      if (!res.success || !res.token) {
        return NextResponse.json(
          {
            error: res.error || "Autentikasi gagal. Kredensial tidak valid.",
            remainingSeconds: res.remainingSeconds || 0,
          },
          { status: res.remainingSeconds ? 429 : 401 }
        );
      }

      const response = NextResponse.json(
        {
          success: true,
          message: "Akses root diotorisasi.",
          token: res.token,
        },
        { status: 200 }
      );

      // Only mark secure if actually on HTTPS to prevent browser cookie drops over HTTP IP
      const isHttps =
        req.nextUrl.protocol === "https:" ||
        req.headers.get("x-forwarded-proto") === "https";

      response.cookies.set("admin_session", res.token, {
        httpOnly: true,
        secure: isHttps,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    if (action === "logout") {
      const token = extractToken(req);
      if (token) {
        revokeSessionToken(token);
      }
      const response = NextResponse.json({ success: true, message: "Sesi dihentikan." });
      response.cookies.delete("admin_session");
      return response;
    }

    if (action === "update-credentials") {
      const token = extractToken(req);
      if (!verifySessionToken(token)) {
        return NextResponse.json({ error: "Sesi tidak diotorisasi." }, { status: 401 });
      }

      const { currentPassword, newUsername, newPassword } = body;
      if (!currentPassword || !newPassword) {
        return NextResponse.json(
          { error: "Password saat ini dan password baru wajib diisi." },
          { status: 400 }
        );
      }

      const res = updateCredentials(currentPassword, newUsername, newPassword);
      if (!res.success) {
        return NextResponse.json({ error: res.message }, { status: 400 });
      }

      return NextResponse.json({ success: true, message: res.message });
    }

    if (action === "revoke-other-sessions") {
      const token = extractToken(req);
      if (!verifySessionToken(token)) {
        return NextResponse.json({ error: "Sesi tidak diotorisasi." }, { status: 401 });
      }

      const store = getCMSStore();
      store.auth.sessions = token ? [token] : [];
      saveCMSStore(store, "Revoked Other Sessions");
      return NextResponse.json({ success: true, message: "Semua sesi lain berhasil dihentikan." });
    }

    return NextResponse.json({ error: "Aksi tidak dikenali." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal server error: " + (err?.message || "Kesalahan server") },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const token = extractToken(req);
  const isAuthenticated = verifySessionToken(token);

  if (!isAuthenticated) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const store = getCMSStore();
  return NextResponse.json({
    authenticated: true,
    user: {
      username: store.auth.username,
      activeSessions: store.auth.sessions.length,
      updatedAt: store.auth.updatedAt,
    },
  });
}
