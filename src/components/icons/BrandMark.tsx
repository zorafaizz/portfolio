import React from "react";

interface BrandMarkProps {
  className?: string;
  framed?: boolean;
}

/**
 * Bespoke architectural F/FZ monogram mark for Sultan Faiz (itsfaiz.my.id).
 * Sharp chamfered geometry with a calibrated emerald telemetry cut.
 */
export function BrandMark({ className = "w-5 h-5", framed = false }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {framed && (
        <path
          d="M5 1H27L31 5V27L27 31H5L1 27V5L5 1Z"
          fill="#09090b"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
      )}
      {/* Primary architectural F pillar + chamfered top bar */}
      <path
        d="M7 6H25L22.5 9.5H11V14.5H20.5L18.2 18H11V26H7V6Z"
        fill="currentColor"
      />
      {/* Precision crimson aperture diagonal node / Z-telemetry cut */}
      <path d="M16.5 22.5L23.5 15.5H26L19 22.5H16.5Z" fill="#C72E36" />
      <rect x="21.5" y="22.5" width="3.5" height="3.5" fill="#C72E36" />
    </svg>
  );
}
