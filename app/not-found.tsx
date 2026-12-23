import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Nelly Almaktoum" };

const wrap = { minHeight: "100dvh", display: "grid", placeContent: "center", justifyItems: "center", gap: 14, padding: 24, background: "#0d060b", color: "#c494ae", textAlign: "center" } as const;
const pixel = { fontFamily: "var(--font-pixel), monospace", letterSpacing: 2 } as const;

export default function NotFound() {
  return (
    <div role="main" lang="en" dir="ltr" style={wrap}>
      <p style={{ ...pixel, margin: 0, fontSize: 12, color: "#946f85" }}>GAME OVER</p>
      <h1 style={{ margin: 0, fontFamily: "var(--font-banner), monospace", fontWeight: 400, fontSize: 96, lineHeight: 0.8, color: "#f2669f", textShadow: "0 4px 0 #82264f" }}>404</h1>
      <p style={{ margin: 0, fontFamily: "var(--font-body), sans-serif", fontSize: 16, color: "#fad8e7" }}>This page could not be found.</p>
      <p lang="ar" dir="rtl" style={{ margin: 0, fontFamily: "var(--font-ar), sans-serif", fontSize: 15 }}>هذه الصفحة غير موجودة</p>
      {/* a full page load on purpose, the address was wrong */}
      <a href="/" style={{ ...pixel, marginTop: 10, padding: "12px 20px", background: "#f2669f", color: "#1a0612", fontSize: 14, textDecoration: "none" }}>
        BACK TO NELMKT.COM
      </a>
    </div>
  );
}
