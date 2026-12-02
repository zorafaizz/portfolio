import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07090d",
          borderRadius: 36,
          border: "3px solid rgba(226,232,240,0.14)",
        }}
      >
        <svg viewBox="0 0 64 64" width="132" height="132" fill="none">
          <path d="M15 14H49L44 21H22V30H40L35.5 37H22V50H15V14Z" fill="#f1f5f9" />
          <path d="M32 43L45 30H50L37 43H32Z" fill="#38bdf8" />
          <rect x="42" y="43" width="7" height="7" fill="#38bdf8" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
