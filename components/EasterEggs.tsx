"use client";

import { useEffect, useRef, useState } from "react";

// small nods to games and internet culture I love. no spoilers, no assets, just vibes.
const WORDS: Record<string, [string, string]> = {
  determination: ["* Reading this portfolio fills you with", "DETERMINATION."],
  praisethesun: ["\\[T]/", "PRAISE THE SUN"],
  deviant: ["SOFTWARE INSTABILITY ▲▲▲", "YOU ARE NOW DEVIANT"],
  miku: ["♪ 3 · 9 ♪", "SAN-KYU! THANKS FOR VISITING"],
  cake: ["The research is real, the awards are real.", "THE CAKE, HOWEVER, IS A LIE"],
  sus: ["Nelly was not the impostor.", "0 IMPOSTORS REMAIN"],
  listen: ["HEY! LISTEN!", "SHE'S OPEN TO RESEARCH COLLABORATION"],
  doge: ["such research · very award · much satellite", "WOW"],
  creeper: ["sssssss…", "JUST KIDDING. NOTHING EXPLODED."],
  gg: ["", "GG WP - THANKS FOR STOPPING BY"],
  hesoyam: ["+HEALTH +ARMOR +$250K", "CHEAT ACTIVATED (NOT REALLY)"],
  stonks: ["Awards: 📈  Sleep: 📉", "STONKS"],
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
    // tap targets (these work on phones too)
    const TAPS: [string, number, [string, string]][] = [
      [".award-count", 5, ["Evidence presented. Contradiction found? None.", "NO, THAT'S RIGHT!"]], // danganronpa
      [".player-portrait", 7, ["A wild RESEARCHER appeared!", "NELLY USED MACHINE LEARNING. IT'S SUPER EFFECTIVE!"]], // pokemon
      [".highlight-icon", 3, ["Achievement get!", "YOU FOUND THE GOLDEN STAR ★"]], // mario-ish star
    ];
    let lastTarget = "";
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const hit = TAPS.find(([sel]) => el?.closest?.(sel));
      if (!hit) return;
      if (hit[0] !== lastTarget) clicks = 0;
      lastTarget = hit[0];
      clicks += 1;
      clearTimeout(reset);
      reset = setTimeout(() => (clicks = 0), 1500);
      if (clicks >= hit[1]) {
        clicks = 0;
        show(hit[2]);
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
