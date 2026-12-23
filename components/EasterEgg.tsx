"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { playFx } from "./EasterEggs";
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
      `%c${BANNER}\n\n%cHey, fellow curious one <3\nThe footer is speaking binary. Click it to translate, or decode it yourself:\n${BINARY.en}\n\nAlso: in arcade mode, some words do things if you type them on the page. Think games, anime and rappers.`,
      "color:#f56f9f;font-family:monospace;font-weight:bold",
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

  // simple, quick fade between the binary and the message
  const [fading, setFading] = useState(false);

  function toggle() {
    if (timer.current) clearTimeout(timer.current as unknown as ReturnType<typeof setTimeout>);
    const next = !decoded;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDecoded(next);
      setText(next ? secret : binary);
      return;
    }
    if (next) playFx("binary");
    setFading(true);
    timer.current = setTimeout(() => {
      setDecoded(next);
      setText(next ? secret : binary);
      setFading(false);
      timer.current = null;
    }, 160) as unknown as ReturnType<typeof setInterval>;
  }

  return (
    <button
      type="button"
      className={`egg${decoded ? " open" : ""}`}
      onClick={toggle}
      data-hint={decoded ? undefined : t("▸ tap to decode")}
      aria-label={
        decoded
          ? t(`Decoded message: ${secret}. Click to encode again.`)
          : t("Binary-encoded secret message. Click to decode.")
      }
    >
      <span className={`egg-text${fading ? " fading" : ""}`} dir={decoded && lang === "ar" ? "rtl" : "ltr"}>
        {text}
      </span>
    </button>
  );
}
