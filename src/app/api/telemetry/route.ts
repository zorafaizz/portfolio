import { NextResponse } from "next/server";
import { getPublicCMSContent } from "@/lib/cms-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const { data } = getPublicCMSContent();

  const telemetryResponse = {
    timestamp: new Date().toISOString(),
    status: data.identity.telemetry.status || "SYSTEMS_NOMINAL",
    host: "Linux x86_64",
    tps: data.identity.telemetry.currentTPS || "20.00 / 20.00",
    uptime: data.identity.telemetry.uptime || "99.98%",
    identity: data.identity,
    technologies: data.technologies.map((t) => ({
      name: t.name,
      category: t.category,
      proficiency: t.proficiency,
      spec: t.spec,
    })),
    domains: data.domains.map((d) => ({
      number: d.number,
      title: d.title,
      subtitle: d.subtitle,
      architecture: d.architecture,
    })),
    timeline: data.timeline,
    systemSpecs: data.systemSpecs,
  };

  return NextResponse.json(telemetryResponse, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json",
    },
  });
}
