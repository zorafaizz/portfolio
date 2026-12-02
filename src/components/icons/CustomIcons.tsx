import React from "react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  strokeWidth?: number;
}

function makeIcon(
  paths: (strokeWidth: number) => React.ReactNode,
  displayName: string
) {
  const Component = ({
    className = "w-4 h-4",
    strokeWidth = 1.5,
    ...rest
  }: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {paths(strokeWidth)}
    </svg>
  );
  Component.displayName = displayName;
  return Component;
}

/** Domain 01: Minecraft Voxel Cluster (isometric cube lattice + central tick core) */
export const VoxelClusterIcon = makeIcon(
  () => (
    <>
      <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" />
      <path d="M4 7L12 11.5L20 7" />
      <path d="M12 11.5V21.5" />
      <rect x="10.25" y="5.5" width="3.5" height="3.5" fill="currentColor" stroke="none" />
    </>
  ),
  "VoxelClusterIcon"
);

/** Domain 02: Autonomous Neural Router (directed node routing graph) */
export const NeuralRouterIcon = makeIcon(
  () => (
    <>
      <path d="M5 6.5H9.5L13 10.5H19" />
      <path d="M5 17.5H9.5L13 13.5H19" />
      <path d="M9.5 6.5V17.5" />
      <rect x="2.5" y="4.5" width="3.5" height="3.5" />
      <rect x="2.5" y="16" width="3.5" height="3.5" />
      <path d="M18 8.5L21 10.5L18 12.5" />
      <path d="M18 11.5L21 13.5L18 15.5" />
    </>
  ),
  "NeuralRouterIcon"
);

/** Domain 03: TKJ WireGuard & DoH Tunnel (dual-conduit encrypted ring) */
export const WireTunnelIcon = makeIcon(
  () => (
    <>
      <path d="M7.5 4.5H16.5L20.5 12L16.5 19.5H7.5L3.5 12L7.5 4.5Z" />
      <path d="M9.5 8.5H14.5L16.5 12L14.5 15.5H9.5L7.5 12L9.5 8.5Z" />
      <path d="M2 12H7.5" />
      <path d="M16.5 12H22" />
    </>
  ),
  "WireTunnelIcon"
);

/** Domain 04: Quant SMC Orderflow (candlestick + liquidity sweep vector) */
export const OrderflowIcon = makeIcon(
  () => (
    <>
      <path d="M3 18.5H21" />
      <path d="M7 5V9M7 14V16" />
      <rect x="5.5" y="9" width="3" height="5" />
      <path d="M12.5 4V7.5M12.5 13.5V16.5" />
      <rect x="11" y="7.5" width="3" height="6" />
      <path d="M18 3.5V6M18 11.5V15" />
      <rect x="16.5" y="6" width="3" height="5.5" />
      <path d="M4.5 15.5L11.5 10.5L15 12L20.5 5.5" />
    </>
  ),
  "OrderflowIcon"
);

/** System Die / Core Architecture */
export const RuntimeDieIcon = makeIcon(
  () => (
    <>
      <rect x="5.5" y="5.5" width="13" height="13" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path d="M9 2.5V5.5M15 2.5V5.5M9 18.5V21.5M15 18.5V21.5" />
      <path d="M2.5 9H5.5M2.5 15H5.5M18.5 9H21.5M18.5 15H21.5" />
    </>
  ),
  "RuntimeDieIcon"
);

/** Layered Planes / Multi-Tier Stack */
export const StackPlanesIcon = makeIcon(
  () => (
    <>
      <path d="M12 3L21 7.5L12 12L3 7.5L12 3Z" />
      <path d="M3 12L12 16.5L21 12" />
      <path d="M3 16.5L12 21L21 16.5" />
    </>
  ),
  "StackPlanesIcon"
);

/** Live Telemetry Signal Pulse */
export const SignalPulseIcon = makeIcon(
  () => (
    <>
      <path d="M2.5 12.5H6.5L9 5.5L13 18.5L16 10L18 12.5H21.5" />
    </>
  ),
  "SignalPulseIcon"
);

/** Sharp Geometric Verification Diamond Check */
export const VerifiedMarkIcon = makeIcon(
  () => (
    <>
      <path d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z" />
      <path d="M8.5 12L11 14.5L16 9.5" />
    </>
  ),
  "VerifiedMarkIcon"
);

/** Timeline / Architectural Branch Node */
export const BranchNodeIcon = makeIcon(
  () => (
    <>
      <path d="M3 12H8.5M15.5 12H21" />
      <path d="M12 5L16.5 12L12 19L7.5 12L12 5Z" />
    </>
  ),
  "BranchNodeIcon"
);

/** Chamfered Hex Security Shield */
export const ShieldLockIcon = makeIcon(
  () => (
    <>
      <path d="M12 2.5L20 6V12.5C20 17 16.4 20.1 12 21.5C7.6 20.1 4 17 4 12.5V6L12 2.5Z" />
      <path d="M9.5 12L11.2 13.8L15 10" />
    </>
  ),
  "ShieldLockIcon"
);

/** Minimal Architectural Prompt Frame */
export const ConsolePromptIcon = makeIcon(
  () => (
    <>
      <path d="M3.5 4.5H20.5V19.5H3.5V4.5Z" />
      <path d="M7.5 9.5L10.5 12L7.5 14.5" />
      <path d="M13 14.5H16.5" />
    </>
  ),
  "ConsolePromptIcon"
);

/** Globe Meridian Grid */
export const GlobeMeridianIcon = makeIcon(
  () => (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3.5 9H20.5M3.5 15H20.5" />
    </>
  ),
  "GlobeMeridianIcon"
);

/** Optically Nudged Replay Play Triangle */
export const ReplayGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M7.5 5.5L18.5 12L7.5 18.5V5.5Z" />
    </>
  ),
  "ReplayGlyphIcon"
);

/** Sharp Chevron Down */
export const ChevronGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M6 9.5L12 15.5L18 9.5" />
    </>
  ),
  "ChevronGlyphIcon"
);

/** Architectural Menu Bars */
export const MenuBarsIcon = makeIcon(
  () => (
    <>
      <path d="M4 7H20" />
      <path d="M4 12H15" />
      <path d="M4 17H20" />
    </>
  ),
  "MenuBarsIcon"
);

/** Sharp Close Cross */
export const CloseCrossIcon = makeIcon(
  () => (
    <>
      <path d="M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5" />
    </>
  ),
  "CloseCrossIcon"
);

/** East Arrow */
export const ArrowEastIcon = makeIcon(
  () => (
    <>
      <path d="M4 12H19.5" />
      <path d="M14 6.5L19.5 12L14 17.5" />
    </>
  ),
  "ArrowEastIcon"
);

/** External Link Arrow */
export const ExternalArrowIcon = makeIcon(
  () => (
    <>
      <path d="M14 4.5H19.5V10" />
      <path d="M19.5 4.5L10.5 13.5" />
      <path d="M19.5 14V19.5H4.5V4.5H10" />
    </>
  ),
  "ExternalArrowIcon"
);

/** Copy Glyph */
export const CopyGlyphIcon = makeIcon(
  () => (
    <>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" />
      <path d="M15.5 8.5V4H4V15.5H8.5" />
    </>
  ),
  "CopyGlyphIcon"
);

/** Check Glyph */
export const CheckGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M5 12.5L9.5 17L19 7.5" />
    </>
  ),
  "CheckGlyphIcon"
);

/** Mail Envelope */
export const MailGlyphIcon = makeIcon(
  () => (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6.5L12 13L21 6.5" />
    </>
  ),
  "MailGlyphIcon"
);

/** Location Coordinate Pin */
export const PinGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M12 21.5L6.5 14C4.8 11.7 5 8.3 7 6.3C9.8 3.6 14.2 3.6 17 6.3C19 8.3 19.2 11.7 17.5 14L12 21.5Z" />
      <rect x="10.25" y="8.5" width="3.5" height="3.5" />
    </>
  ),
  "PinGlyphIcon"
);

/** Printer Export Glyph */
export const PrinterGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M6.5 8.5V3.5H17.5V8.5" />
      <path d="M6.5 16.5H3.5V9.5H20.5V16.5H17.5" />
      <rect x="6.5" y="13.5" width="11" height="7" />
    </>
  ),
  "PrinterGlyphIcon"
);

/** Code Bracket Glyph */
export const CodeBracketIcon = makeIcon(
  () => (
    <>
      <path d="M8.5 7L3.5 12L8.5 17" />
      <path d="M15.5 7L20.5 12L15.5 17" />
      <path d="M13.5 5L10.5 19" />
    </>
  ),
  "CodeBracketIcon"
);

/** Precision Sliders */
export const SlidersGlyphIcon = makeIcon(
  () => (
    <>
      <path d="M4 7H20M4 12H20M4 17H20" />
      <rect x="7" y="5" width="3" height="4" fill="currentColor" stroke="none" />
      <rect x="14" y="10" width="3" height="4" fill="currentColor" stroke="none" />
      <rect x="9" y="15" width="3" height="4" fill="currentColor" stroke="none" />
    </>
  ),
  "SlidersGlyphIcon"
);

/** Database Cylinder Stack */
export const DatabaseStackIcon = makeIcon(
  () => (
    <>
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
      <path d="M4.5 6V18C4.5 19.5 7.9 20.8 12 20.8C16.1 20.8 19.5 19.5 19.5 18V6" />
      <path d="M4.5 12C4.5 13.5 7.9 14.8 12 14.8C16.1 14.8 19.5 13.5 19.5 12" />
    </>
  ),
  "DatabaseStackIcon"
);

/** Chart Bars */
export const ChartBarsIcon = makeIcon(
  () => (
    <>
      <path d="M3 20H21" />
      <rect x="5" y="12" width="3" height="8" />
      <rect x="10.5" y="7" width="3" height="13" />
      <rect x="16" y="4" width="3" height="16" />
    </>
  ),
  "ChartBarsIcon"
);

/** Alert Triangle */
export const AlertTriangleIcon = makeIcon(
  () => (
    <>
      <path d="M12 3.5L21 19.5H3L12 3.5Z" />
      <path d="M12 9.5V14" />
      <rect x="11.25" y="16" width="1.5" height="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  "AlertTriangleIcon"
);

/** Broadcast Signal Glyph */
export const BroadcastGlyphIcon = makeIcon(
  () => (
    <>
      <rect x="10.25" y="10.25" width="3.5" height="3.5" fill="currentColor" stroke="none" />
      <path d="M7.5 16.5C5.2 14.2 5.2 9.8 7.5 7.5" />
      <path d="M16.5 7.5C18.8 9.8 18.8 14.2 16.5 16.5" />
      <path d="M4.5 19.5C1 16 1 8 4.5 4.5" />
      <path d="M19.5 4.5C23 8 23 16 19.5 19.5" />
    </>
  ),
  "BroadcastGlyphIcon"
);
