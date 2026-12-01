import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getCMSStore,
  verifySessionToken,
  updateCMSPortfolioData,
  updateCMSAssets,
  listSnapshots,
  restoreSnapshot,
  resetToDefaults,
  runSystemDiagnostics,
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

export async function GET(req: NextRequest) {
  const token = extractToken(req);
  if (!verifySessionToken(token)) {
    return NextResponse.json(
      { error: "Sesi tidak diotorisasi." },
      { status: 401 }
    );
  }

  const store = getCMSStore();
  const snapshots = listSnapshots();
  const diagnostics = runSystemDiagnostics();

  return NextResponse.json({
    data: store.data,
    assets: store.assets,
    snapshots,
    diagnostics,
  });
}

export async function POST(req: NextRequest) {
  const token = extractToken(req);
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sesi tidak diotorisasi. Silakan login kembali." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = body.action || body.type;

    if (action === "restore-snapshot") {
      if (!body.filename) {
        return NextResponse.json({ error: "Nama berkas snapshot wajib disertakan." }, { status: 400 });
      }
      const res = restoreSnapshot(body.filename);
      if (!res.success) {
        return NextResponse.json({ error: res.message }, { status: 400 });
      }
      const store = getCMSStore();
      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: res.message,
        data: store.data,
        assets: store.assets,
      });
    }

    if (action === "reset-default") {
      const res = resetToDefaults();
      if (!res.success) {
        return NextResponse.json({ error: res.message }, { status: 500 });
      }
      const store = getCMSStore();
      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: res.message,
        data: store.data,
        assets: store.assets,
      });
    }

    if (action === "run-diagnostics") {
      const diagnostics = runSystemDiagnostics();
      return NextResponse.json({ success: true, diagnostics });
    }

    if (action === "update-assets" || action === "assets") {
      if (!body.assets) {
        return NextResponse.json({ error: "Data aset kosong." }, { status: 400 });
      }
      const ok = updateCMSAssets(body.assets);
      if (!ok) return NextResponse.json({ error: "Gagal menyimpan aset ke penyimpanan lokal." }, { status: 500 });
      revalidatePath("/");
      return NextResponse.json({ success: true, message: "Aset visual berhasil diperbarui." });
    }

    // Default: Portfolio Data Update with Smart Validator
    if (body.data) {
      const updateResult = updateCMSPortfolioData(body.data);
      if (!updateResult.success) {
        return NextResponse.json({ error: "Gagal menyimpan data portofolio." }, { status: 500 });
      }

      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: updateResult.fixes.length > 0
          ? `Data berhasil disimpan dengan ${updateResult.fixes.length} normalisasi otomatis.`
          : "Data portofolio berhasil disimpan secara atomik.",
        fixes: updateResult.fixes,
        anomalies: updateResult.anomalies,
      });
    }

    return NextResponse.json({ error: "Format request tidak valid." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: "Gagal memproses data: " + (err?.message || "Format tidak valid") }, { status: 400 });
  }
}
