import { ImageResponse } from "next/og";

export const alt = "Lumo: ventas, inventario y fiados en tu celular, con IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f8f4ef",
          color: "#17120f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "#17120f", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="42" height="42" viewBox="0 0 64 64">
              <path d="M12 4v48h48" fill="none" stroke="#ffffff" strokeWidth="12" />
              <rect x="30" y="18" width="16" height="16" fill="#dd5313" />
            </svg>
          </div>
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -2 }}>lumo</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -4, display: "flex", flexWrap: "wrap" }}>
            <span>Tu caja cuadrada,&nbsp;</span>
            <span style={{ color: "#dd5313" }}>sin calculadora.</span>
          </div>
          <div style={{ fontSize: 32, color: "#72685f" }}>Ventas, inventario y fiados en tu celular, con una IA que te dice cómo va tu negocio.</div>
        </div>
      </div>
    ),
    size
  );
}
