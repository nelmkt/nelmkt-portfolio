"use client";

import { useEffect, useState } from "react";
import { useT } from "./lang";

export default function PageFx() {
  const t = useT();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a href="#player" className={`to-top${showTop ? " show" : ""}`} aria-label={t("Back to top")}>
      <svg className="arcade-only" width="12" height="10" viewBox="0 0 6 5" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M2 0h2v1h1v1h1v1H4v2H2V3H0V2h1V1h1z" fill="currentColor" />
      </svg>
      <span className="arcade-only">{t("TOP")}</span>
      <span className="pro-only">{t("Top")}</span>
    </a>
  );
}
