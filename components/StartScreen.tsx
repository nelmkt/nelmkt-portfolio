"use client";

import { useEffect, useRef, useState } from "react";
import PixelText from "./PixelText";
import { profile } from "./data";
import { useT } from "./lang";
import { type Mode, setMode } from "./mode";
import { FRAMES, SPRITE_H, SPRITE_W, drawSprite } from "./sprite";

// golden-ratio steps spread the stars evenly instead of bunching them at the edges
const STARS = Array.from({ length: 34 }, (_, i) => {
  const r = (step: number) => ((i + 1) * step) % 1;
  return {
    left: `${(r(0.618034) * 100).toFixed(2)}%`,
    top: `${(9 + r(0.754878) * 46).toFixed(2)}%`,
    size: i % 7 === 0 ? 4 : i % 3 === 0 ? 3 : 2,
    delay: `${(r(0.569840) * 4.5).toFixed(2)}s`,
    pink: i % 5 === 0,
  };
});

function StartRunner() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let f = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawSprite(ctx, FRAMES[f % 2], 0, 0, 1);
    };
    draw();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      f++;
      draw();
    }, 140);
    return () => clearInterval(id);
  }, []);
  return <canvas ref={ref} className="start-runner" width={SPRITE_W} height={SPRITE_H} aria-hidden="true" />;
}

export default function StartScreen() {
  const t = useT();
  const [open, setOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [best, setBest] = useState(0);
  const [sel, setSel] = useState(-1);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("nelmkt-started")) setOpen(false);
      setBest(Number(localStorage.getItem("nelmkt-best") || 0));
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)) {
        e.preventDefault();
        const items = [...document.querySelectorAll<HTMLButtonElement>(".start-menu button")];
        const next = sel < 0 ? 0 : (sel + 1) % items.length;
        setSel(next);
        items[next]?.focus();
        return;
      }
      if (e.target instanceof HTMLButtonElement && e.key !== "Escape") return;
      if ((e.key === "Enter" || e.key === " " || e.key === "Escape") && sel >= 0) {
        e.preventDefault();
        start(sel === 1 ? "pro" : "arcade");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  });

  function start(mode: Mode = "arcade") {
    setMode(mode);
    try {
      sessionStorage.setItem("nelmkt-started", "1");
    } catch {}
    setLeaving(true);
    setTimeout(() => setOpen(false), 240);
  }

  if (!open) return null;

  return (
    <div
      className={`start-screen${leaving ? " leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={t("Start screen")}
    >
      <div className="start-sky" aria-hidden="true">
        {STARS.map((s, i) => (
          <span
            key={i}
            className={`start-star${s.pink ? " pink" : ""}`}
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}
        <div className="start-sun" />
      </div>
      <div className="start-floor" aria-hidden="true" />
      <StartRunner />

      <div className="start-arcade" aria-hidden="true">
        <span>
          <b>1UP</b> 000000
        </span>
        <span>
          <b>HI-SCORE</b> {String(best).padStart(6, "0")}
        </span>
        <span>
          <b>CREDIT</b> 01
        </span>
      </div>

      <div className="start-inner">
        <div className="start-top">
          <p className="start-kicker">{t("NELMKT PRESENTS")}</p>
          <h1 className="start-title">
            NELLY
            <br />
            ALMAKTOUM
          </h1>
          <p className="start-ar">
            <PixelText text={profile.nameAr} size={14} scale={3} shadow="#b8306f" />
          </p>
          <div className="start-thermal" aria-hidden="true" />
        </div>
        <div className="start-bottom">
          <p className="start-sub">
            <span className="start-role">{t("AI/ML & Green Tech Researcher & Engineer")}</span>
            <br />
            <span>{t("King Abdulaziz University")}</span>
          </p>
          <p className="start-choose">{t("CHOOSE YOUR VIEW")}</p>
          <div className="start-menu start-choices">
            <button
              className={`start-choice choice-arcade${sel === 0 ? " sel" : ""}`}
              onClick={() => start("arcade")}
              onFocus={() => setSel(0)}
              onMouseEnter={() => setSel(0)}
            >
              <svg className="choice-ic" width="18" height="12" viewBox="0 0 12 8" shapeRendering="crispEdges" aria-hidden="true">
                <path d="M2 0h8v1h1v1h1v5h-1v1H8V7H4v1H1V7H0V2h1V1h1z" fill="currentColor" />
                <path d="M2 3h1V2h1v1h1v1H4v1H3V4H2z M8 2h1v1H8z M9 4h1v1H9z" fill="var(--choice-bg)" />
              </svg>
              <span className="choice-title">{t("ARCADE")}</span>
            </button>
            <button
              className={`start-choice choice-pro${sel === 1 ? " sel" : ""}`}
              onClick={() => start("pro")}
              onFocus={() => setSel(1)}
              onMouseEnter={() => setSel(1)}
            >
              <svg className="choice-ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 8h16v11H4z M9 8V5h6v3 M4 13h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <span className="choice-title">{t("PROFESSIONAL")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
