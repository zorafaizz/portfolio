import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sultan Faiz Ar Rasyid",
    short_name: "FAIZ.SYS",
    description:
      "Systems Builder & Network Engineer — TKJ Infrastructure, Minecraft 20.0 TPS, AI Router, & Quant Telemetry.",
    start_url: "/",
    display: "standalone",
    background_color: "#07090d",
    theme_color: "#07090d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
