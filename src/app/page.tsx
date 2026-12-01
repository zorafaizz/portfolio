import React from "react";
import { getPublicCMSContent } from "@/lib/cms-server";
import { PortfolioShell } from "@/components/PortfolioShell";

export const dynamic = "force-dynamic";

export default function Home() {
  const { data, assets } = getPublicCMSContent();
  return <PortfolioShell baseData={data} assets={assets} />;
}
