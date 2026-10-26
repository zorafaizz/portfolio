import { NextRequest, NextResponse } from "next/server";
import {
  getCMSStore,
  saveCMSStore,
  verifySessionToken,
  updateCMSPortfolioData,
  updateCMSAssets,
} from "@/lib/cms-server";

export async function GET() {
  const store = getCMSStore();
  return NextResponse.json({
    data: store.data,
    assets: store.assets,
  });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("admin_session")?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sesi tidak diotorisasi." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const type = body.type; // "data" | "assets" | "full"

    if (type === "assets") {
      const ok = updateCMSAssets(body.assets);
      if (!ok) return NextResponse.json({ error: "Gagal menyimpan aset." }, { status: 500 });
      return NextResponse.json({ success: true, message: "Aset berhasil diperbarui." });
    }

    if (type === "data" || type === "portfolio") {
      const ok = updateCMSPortfolioData(body.data);
      if (!ok) return NextResponse.json({ error: "Gagal menyimpan data portofolio." }, { status: 500 });
      return NextResponse.json({ success: true, message: "Data portofolio berhasil disimpan." });
    }

    // Default: update entire store data
    if (body.data) {
      updateCMSPortfolioData(body.data);
    }
    if (body.assets) {
      updateCMSAssets(body.assets);
    }

    return NextResponse.json({ success: true, message: "Pembaruan CMS berhasil disimpan." });
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
}
