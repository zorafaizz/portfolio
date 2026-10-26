import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { verifySessionToken } from "@/lib/cms-server";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("admin_session")?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sesi tidak diotorisasi." }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const target = (formData.get("target") as string) || "custom"; // "heroBg" | "xRayPortrait" | "cvPhoto"

    if (!file) {
      return NextResponse.json({ error: "File tidak ditemukan dalam form data." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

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
      const ext = path.extname(file.name) || ".png";
      fileName = `upload-${Date.now()}${ext}`;
    }

    const filePath = path.join(publicDir, fileName);
    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/${fileName}?v=${Date.now()}`,
      fileName,
    });
  } catch {
    return NextResponse.json({ error: "Gagal mengunggah file." }, { status: 500 });
  }
}
