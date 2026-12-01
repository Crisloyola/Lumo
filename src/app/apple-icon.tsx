import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The Lumo tile: rounded black tile, white L, orange light piece. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f1ec" }}>
        <div style={{ width: "112", height: "112", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "26px", background: "#17120f" }}>
        <svg width="104" height="104" viewBox="0 0 64 64">
          <path d="M12 4v48h48" fill="none" stroke="#ffffff" strokeWidth="12" />
          <rect x="30" y="18" width="16" height="16" fill="#dd5313" />
        </svg>
        </div>
      </div>
    ),
    size
  );
}
