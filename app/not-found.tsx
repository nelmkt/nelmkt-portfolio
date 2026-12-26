import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Nelly Almaktoum" };

const wrap = { minHeight: "100dvh", display: "grid", placeContent: "center", justifyItems: "center", gap: 14, padding: 24, background: "#0d060b", color: "#c494ae", textAlign: "center" } as const;
const pixel = { fontFamily: "var(--font-pixel), monospace" } as const;

export default function NotFound() {
  return (
    <div role="main" lang="en" dir="ltr" style={wrap}>
      <h1 style={{ margin: 0, fontFamily: "var(--font-banner), monospace", fontWeight: 400, fontSize: 96, lineHeight: 0.8, color: "#f2669f", textShadow: "0 4px 0 #82264f" }}>404</h1>
      <p style={{ margin: 0, fontFamily: "var(--font-body), sans-serif", fontSize: 16, color: "#fad8e7" }}>Game over. This page does not exist.</p>
      <p lang="ar" dir="rtl" style={{ margin: 0, fontFamily: "var(--font-ar), sans-serif", fontSize: 15 }}>انتهت اللعبة. هذه الصفحة غير موجودة.</p>
      {/* a full page load on purpose, the address was wrong */}
      <a href="/" style={{ ...pixel, marginTop: 10, padding: "12px 20px", background: "#f2669f", color: "#1a0612", fontSize: 14, textDecoration: "none" }}>
        BACK TO NELMKT.COM
      </a>
    </div>
  );
}
