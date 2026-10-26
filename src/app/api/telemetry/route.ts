import { NextResponse } from "next/server";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export async function GET() {
  const telemetryResponse = {
    timestamp: new Date().toISOString(),
    status: "SYSTEMS_NOMINAL",
    host: "Linux x86_64",
    tps: "20.00 / 20.00",
    uptime: "99.98%",
    identity: PORTFOLIO_DATA.identity,
    technologies: PORTFOLIO_DATA.technologies.map((t) => ({
      name: t.name,
      category: t.category,
      proficiency: t.proficiency,
      spec: t.spec,
    })),
    domains: PORTFOLIO_DATA.domains.map((d) => ({
      number: d.number,
      title: d.title,
      subtitle: d.subtitle,
      architecture: d.architecture,
    })),
    timeline: PORTFOLIO_DATA.timeline,
    systemSpecs: PORTFOLIO_DATA.systemSpecs,
  };

  return NextResponse.json(telemetryResponse, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      "Content-Type": "application/json",
    },
  });
}
