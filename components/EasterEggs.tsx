"use client";

import { useEffect, useRef, useState } from "react";

// small nods to games I love. no spoilers, no assets, just vibes.
const WORDS: Record<string, [string, string]> = {
  determination: ["* Reading this portfolio fills you with", "DETERMINATION."],
  praisethesun: ["\\[T]/", "PRAISE THE SUN"],
  deviant: ["SOFTWARE INSTABILITY ▲▲▲", "YOU ARE NOW DEVIANT"],
  miku: ["♪ 3 · 9 ♪", "SAN-KYU! THANKS FOR VISITING"],
};

export default function EasterEggs() {
  const [msg, setMsg] = useState<[string, string] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const show = (m: [string, string]) => {
      setMsg(m);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(null), 4200);
    };

    // undertale + dark souls: type a word anywhere (outside inputs)
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.key.length !== 1 || !/[a-z]/i.test(e.key)) return;
      typed = (typed + e.key.toLowerCase()).slice(-20);
      for (const w of Object.keys(WORDS)) if (typed.endsWith(w)) { typed = ""; show(WORDS[w]); }
    };

    // danganronpa: click the award count five times
    let clicks = 0;
    let reset: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement)?.closest?.(".award-count")) return;
      clicks += 1;
      clearTimeout(reset);
      reset = setTimeout(() => (clicks = 0), 1500);
      if (clicks >= 5) {
        clicks = 0;
        show(["Evidence presented. Contradiction found? None.", "NO, THAT'S RIGHT!"]);
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      clearTimeout(timer.current);
      clearTimeout(reset);
    };
  }, []);

  if (!msg) return null;
  return (
    <div className="cheat-toast egg-toast" role="status">
      {msg[0] && (<>{msg[0]}<br /></>)}
      <b>{msg[1]}</b>
    </div>
  );
}
