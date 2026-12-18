"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { LangContext, useT } from "./lang";

const SECRETS = { en: "stay curious", ar: "ابقَ فضوليًا" };
const toBinary = (s: string) =>
  Array.from(new TextEncoder().encode(s), (b) => b.toString(2).padStart(8, "0")).join(" ");
const BINARY = { en: toBinary(SECRETS.en), ar: toBinary(SECRETS.ar) };

const BANNER = [
  " _  _  ___  _     __  __  _  __ _____ ",
  "| \\| || __|| |   |  \\/  || |/ /|_   _|",
  "| .` || _| | |__ | |\\/| || ' <   | |  ",
  "|_|\\_||___||____||_|  |_||_|\\_\\  |_|  ",
].join("\n");

export default function EasterEgg() {
  const t = useT();
  const lang = useContext(LangContext);
  const secret = SECRETS[lang];
  const binary = BINARY[lang];
  const [text, setText] = useState(binary);
  const [decoded, setDecoded] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    console.log(
      `%c${BANNER}\n\n%cHey, fellow curious one <3\nThe footer is speaking binary. Click it to translate, or decode it yourself:\n${BINARY.en}\n\nOld-school players might also try: up up down down left right left right B A`,
      "color:#ff3d8b;font-family:monospace;font-weight:bold",
      "color:#c08bd6;font-family:monospace",
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setDecoded(false);
    setText(BINARY[lang]);
  }, [lang]);

  // fluid decode: every 8-bit group melts into its letter in a staggered wave
  const [anim, setAnim] = useState<null | { open: boolean; go: boolean }>(null);
  const STAGGER = 55;
  const MELT = 380;

  function toggle() {
    if (timer.current) clearInterval(timer.current);
    const next = !decoded;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDecoded(next);
      setText(next ? secret : binary);
      return;
    }
    setAnim({ open: next, go: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setAnim({ open: next, go: true })));
    const total = Array.from(secret).length * STAGGER + MELT + 40;
    timer.current = setTimeout(() => {
      setDecoded(next);
      setText(next ? secret : binary);
      setAnim(null);
      timer.current = null;
    }, total) as unknown as ReturnType<typeof setInterval>;
  }

  const groups = Array.from(secret);
  const showLetters = anim ? (anim.go ? anim.open : !anim.open) : decoded;

  return (
    <button
      type="button"
      className={`egg${decoded ? " open" : ""}`}
      onClick={toggle}
      data-hint={decoded ? undefined : t("psst… decode me")}
      aria-label={
        decoded
          ? t(`Decoded message: ${secret}. Click to encode again.`)
          : t("Binary-encoded secret message. Click to decode.")
      }
    >
      {anim ? (
        <span className="egg-text egg-flow" dir="ltr" aria-hidden="true">
          {groups.map((ch, i) => (
            <span
              key={i}
              className={`egg-g${showLetters ? " on" : ""}`}
              style={{ transitionDelay: `${(anim.open ? i : groups.length - 1 - i) * STAGGER}ms` }}
            >
              <span className="egg-bits">{toBinary(ch)}</span>
              <span className="egg-ch">{ch === " " ? "\u00a0" : ch}</span>
            </span>
          ))}
        </span>
      ) : (
        <span className="egg-text" dir={decoded && lang === "ar" ? "rtl" : "ltr"}>
          {text}
        </span>
      )}
    </button>
  );
}
