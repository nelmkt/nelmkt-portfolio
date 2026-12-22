"use client";

import { useEffect, useRef, useState } from "react";
import PixelText from "./PixelText";
import { profile } from "./data";
import { useT } from "./lang";
import { type Mode, setMode } from "./mode";
import { FRAMES, SPRITE_H, SPRITE_W, drawSprite } from "./sprite";

function Runner() {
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
    }, 180);
    return () => clearInterval(id);
  }, []);
  return <canvas ref={ref} className="gate-runner" width={SPRITE_W} height={SPRITE_H} aria-hidden="true" />;
}

export default function StartScreen() {
  const tr = useT();
  const [open, setOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("nelmkt-started")) setOpen(false);
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      const items = [...document.querySelectorAll<HTMLButtonElement>(".gate-go")];
      items[document.activeElement === items[0] ? 1 : 0]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function start(mode: Mode) {
    setMode(mode);
    try {
      sessionStorage.setItem("nelmkt-started", "1");
    } catch {}
    setLeaving(true);
    setTimeout(() => setOpen(false), 280);
  }

  if (!open) return null;

  return (
    <div className={`gate${leaving ? " leaving" : ""}`} role="dialog" aria-modal="true" aria-label={tr("Choose a version of the site")}>
      <section className="gate-side gate-pro" onClick={() => start("pro")}>
        <div className="gate-inner">
          <p className="gate-kind">{tr("Professional")}</p>
          <img className="gate-pic" src="/photo.jpg" alt={tr("Photo of Nelly Almaktoum")} width={640} height={640} />
          <h1 className="gate-name">{profile.name}</h1>
          <p className="gate-ar" lang="ar" dir="rtl">{profile.nameAr}</p>
          <p className="gate-role">{tr("ML researcher and inventor, King Abdulaziz University")}</p>
          <p className="gate-text">{tr("I measured a desert city cooling down and invented a bin that runs itself.")}</p>
          <button type="button" className="gate-go">{tr("Enter professional site")}</button>
        </div>
      </section>

      <section className="gate-side gate-arcade" onClick={() => start("arcade")}>
        <div className="gate-floor" aria-hidden="true" />
        <div className="gate-inner">
          <p className="gate-kind">{tr("Arcade")}</p>
          <img className="gate-pic" src="/portrait.jpg" alt="" width={433} height={412} />
          <p className="gate-name" aria-hidden="true">{profile.name}</p>
          <p className="gate-ar" aria-hidden="true">
            <PixelText text={profile.nameAr} size={13} scale={2} shadow="#7c2450" />
          </p>
          <p className="gate-role">{tr("ML researcher and inventor, King Abdulaziz University")}</p>
          <p className="gate-text">{tr("Same me, more pixels. Dodge bugs, collect languages, find the secrets.")}</p>
          <button type="button" className="gate-go">{tr("Enter arcade")}</button>
        </div>
        <Runner />
      </section>
      <div className="gate-dawn" aria-hidden="true">
        <i />
      </div>
      <p className="gate-note">{tr("You can switch any time from the top bar")}</p>
    </div>
  );
}
