"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "./lang";

// small nods to games and internet culture I love. no spoilers, no assets, just vibes.
// type one of the words anywhere in arcade mode, or use the cheat box on a phone.
const EGGS: Record<string, { words: string[]; say: [string, string] }> = {
  determination: { words: ["determination", "undertale"], say: ["* Reading this portfolio fills you with", "DETERMINATION."] },
  praisethesun: { words: ["praisethesun", "darksouls"], say: ["\\[T]/", "PRAISE THE SUN!"] },
  deviant: { words: ["deviant", "detroit"], say: ["SOFTWARE INSTABILITY ▲▲▲", "YOU ARE NOW DEVIANT"] },
  miku: { words: ["miku", "ميكو"], say: ["♪ 3 - 9 ♪", "SAN-KYU! THANKS FOR VISITING"] },
  listen: { words: ["listen", "zelda", "navi", "زيلدا"], say: ["HEY! LISTEN!", "SHE'S OPEN TO RESEARCH COLLABORATION"] },
  kanye: { words: ["kanye", "كانييه"], say: ["The College Dropout? Not this one.", ""] },
  lain: { words: ["lain"], say: ["Present day. Present time.", "YOU'RE ALREADY CONNECTED TO THE WIRED"] },
  radiohead: { words: ["radiohead", "inrainbows", "راديوهيد"], say: ["15 steps later, it converged.", "PAY WHAT YOU WANT, THE CODE IS FREE"] },
  yugioh: { words: ["yugioh", "يوغي"], say: ["You activated my trap card!", "IT'S TIME TO D-D-D-DEPLOY!"] },
  bloodborne: { words: ["bloodborne"], say: ["A hunter must hunt… for bugs.", "FEAR THE OLD CODE"] },
  hollowknight: { words: ["hollowknight", "silksong"], say: ["You rested at a bench.", "GEO SAVED: 18 AWARDS & HONORS"] },
  persona: { words: ["persona", "بيرسونا"], say: ["I am thou, thou art I…", "NEW CONFIDANT: RESEARCH (RANK MAX)"] },
  danganronpa: { words: ["danganronpa"], say: ["Wrong results are worthless?", "NO, THAT'S WRONG!"] },
  pokemon: { words: ["pokemon", "بوكيمون"], say: ["A wild RESEARCHER appeared!", "NELLY USED MACHINE LEARNING. IT'S SUPER EFFECTIVE!"] },
};
const NO_CHEAT: [string, string] = ["NOTHING HAPPENED…", "TRY A GAME, AN ANIME, A RAPPER OR A BAND"];

// tap targets: what to tap, how many times, which egg
const TAPS: [string, number, string][] = [
  [".group-count", 5, "danganronpa"],
  [".player-portrait", 7, "pokemon"],
  [".hud-hearts", 3, "determination"],
];

// safari on iphones only sends a click for elements with a click handler of their own,
// so the tap targets get an empty one and the listener on the page does the counting
export const tappable = () => {};

const isPro = () => document.documentElement.dataset.mode === "pro";

const scenes = () => import("./eggFx");

/** plays the full-screen scene of an egg. arcade only, pro stays calm */
export function playFx(name: string) {
  if (isPro()) return;
  scenes().then((m) => m.playEgg(name)).catch(() => {});
}

export default function EasterEggs() {
  const t = useT();
  const [msg, setMsg] = useState<[string, string] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const say = (m: [string, string]) => {
      setMsg(m);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(null), 4200);
    };
    // "radiohead in rainbows" holds two of the words, the second one must not start the scene over
    let playing = "";
    let until = 0;
    const fire = (name: string) => {
      if (isPro() || (name === playing && Date.now() < until)) return;
      playing = name;
      until = Date.now() + 3200;
      say(EGGS[name].say);
      playFx(name);
    };

    let typed = "";
    let typedAr = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      // on an arabic keyboard the key says م but the code still says KeyL
      const letter = /^[a-z]$/i.test(e.key) ? e.key : e.code?.startsWith("Key") ? e.code.slice(3) : "";
      const arabic = /^[\u0621-\u064a]$/.test(e.key) ? e.key : "";
      if (!letter && !arabic) return;
      typed = (typed + letter.toLowerCase()).slice(-20);
      typedAr = (typedAr + arabic).slice(-20);
      const name = Object.keys(EGGS).find((n) => EGGS[n].words.some((w) => typed.endsWith(w) || typedAr.endsWith(w)));
      if (name) {
        typed = typedAr = "";
        fire(name);
      }
    };

    const onCheat = (e: Event) => {
      const code = String((e as CustomEvent).detail).toLowerCase().normalize("NFD").replace(/[^a-z\u0621-\u064a]/g, "");
      const name = code && Object.keys(EGGS).find((n) => EGGS[n].words.some((w) => code.includes(w)));
      if (name) fire(name);
      else say(NO_CHEAT);
    };

    let clicks = 0;
    let lastTarget = "";
    let reset: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      const hit = TAPS.find(([sel]) => (e.target as HTMLElement)?.closest?.(sel));
      if (!hit) return;
      if (hit[0] !== lastTarget) clicks = 0;
      lastTarget = hit[0];
      clicks += 1;
      clearTimeout(reset);
      reset = setTimeout(() => (clicks = 0), 1500);
      if (clicks >= hit[1]) {
        clicks = 0;
        fire(hit[2]);
      }
    };

    // the first tap or key fetches the scenes, so none of them starts late
    const warm = () => {
      if (!isPro()) scenes().catch(() => {});
    };

    window.addEventListener("pointerdown", warm, { once: true });
    window.addEventListener("keydown", warm, { once: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("nelmkt-cheat", onCheat);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointerdown", warm);
      window.removeEventListener("keydown", warm);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("nelmkt-cheat", onCheat);
      document.removeEventListener("click", onClick);
      clearTimeout(timer.current);
      clearTimeout(reset);
    };
  }, []);

  if (!msg) return null;
  return (
    <div className="cheat-toast egg-toast" role="status">
      <span className={`egg-line${msg[0] === "\\[T]/" ? " egg-pose" : ""}`} dir="auto">{t(msg[0])}</span>
      {msg[1] && <b className="egg-line" dir="auto">{t(msg[1])}</b>}
    </div>
  );
}
