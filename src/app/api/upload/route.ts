import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";
import { verifySessionToken, updateCMSAssets } from "@/lib/cms-server";

// Image Magic Bytes Validator
function isValidImageBuffer(buffer: Buffer): boolean {
  if (buffer.length < 8) return false;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return true;
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return true;
  }

  return false;
}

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
  const token = extractToken(req);
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sesi tidak diotorisasi." }, { status: 401 });
  }

  if (process.env.VERCEL) {
    return NextResponse.json(
      {
        error:
          "Upload file ke disk lokal tidak tersedia di Vercel Serverless (filesystem read-only). Gunakan URL gambar eksternal (HTTPS) melalui pengaturan aset CMS.",
      },
      { status: 501 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const target = (formData.get("target") as string) || "custom";

    const allowedTargets = ["bg", "heroBg", "tp", "xRayPortrait", "cvPhoto", "custom"];
    if (!allowedTargets.includes(target)) {
      return NextResponse.json({ error: "Target unggahan tidak valid." }, { status: 400 });
    }

    if (!file || file.size === 0) {
      return NextResponse.json({ error: "File tidak ditemukan atau kosong." }, { status: 400 });
    }

    // Size limit: 20 MB
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "Ukuran berkas melebihi batas maksimal 20 MB." }, { status: 400 });
    }

    const rawExt = path.extname(file.name).toLowerCase();
    const allowedExts = [".jpg", ".jpeg", ".png", ".webp"];
    if (!allowedExts.includes(rawExt)) {
      return NextResponse.json(
        { error: `Format ekstensi ${rawExt} tidak diizinkan. Gunakan JPG, PNG, atau WEBP.` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (!isValidImageBuffer(buffer)) {
      return NextResponse.json(
        { error: "Integritas berkas gagal diverifikasi. Berkas bukan citra gambar biner yang valid." },
        { status: 400 }
      );
    }

    const publicDir = path.join(process.cwd(), "public");
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    let fileName = "";
    if (target === "heroBg" || target === "bg") {
      fileName = "bg.jpg";
    } else if (target === "xRayPortrait" || target === "tp") {
      fileName = "tp.png";
    } else {
      const sanitizedBase = path.basename(file.name, rawExt).replace(/[^a-zA-Z0-9_-]/g, "");
      fileName = `${sanitizedBase || "asset"}-${Date.now()}${rawExt}`;
    }

    const filePath = path.join(publicDir, fileName);
    fs.writeFileSync(filePath, buffer);

    const assetUrl = `/${fileName}?v=${Date.now()}`;

    // Auto-update asset registry in store
    if (target === "heroBg" || target === "bg") {
      updateCMSAssets({ heroBg: assetUrl });
    } else if (target === "xRayPortrait" || target === "tp") {
      updateCMSAssets({ xRayPortrait: assetUrl });
    } else if (target === "cvPhoto") {
      updateCMSAssets({ cvPhoto: assetUrl });
    }

    revalidatePath("/");

    return NextResponse.json({
      success: true,
      message: `Berkas ${fileName} berhasil diunggah dan diverifikasi.`,
      url: assetUrl,
      fileName,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Gagal memproses unggahan file: " + (err?.message || "Kesalahan server") }, { status: 500 });
  }
}
