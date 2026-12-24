"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import EasterEggs, { playFx, tappable } from "./EasterEggs";
import BrandIcon from "./BrandIcon";
import CheatBox from "./CheatBox";
import ContactIcon from "./ContactIcon";
import CursorFx from "./CursorFx";
import EasterEgg from "./EasterEgg";
import PageFx from "./PageFx";
import PixelHeart from "./PixelHeart";
import PixelIcon from "./PixelIcon";
import PixelText from "./PixelText";
import RunnerGame from "./RunnerGame";
import StartScreen from "./StartScreen";
import { type Lang, LangContext, LANG_KEY, TITLE_AR, TITLE_EN, applyLang, translate, useT } from "./lang";
import { setMode, toggleTheme } from "./mode";
import { cvPage, cvPdfs } from "./cv";
import { abroad, academy, languages, links, party, profile, quests, skillTree, stages, trophies } from "./data";

const STORE_KEY = "nelmkt-collected";

const ramp = (i: number, n: number) => ({ ["--t" as string]: n > 1 ? i / (n - 1) : 0 });

// Wahaj, measured change in land surface temperature by greened 30 m pixels per 90 m cell, outside the
// built-up area. from tables/logic_primary_figure2_dose.csv (1,006 matched cells, 95% intervals)
const cooling = [
  { patches: "1–2", est: 2.8, lo: 2.1, hi: 3.3 },
  { patches: "3–4", est: 4.4, lo: 3.3, hi: 5.0 },
  { patches: "5–8", est: 6.8, lo: 4.9, hi: 7.3 },
  { patches: "9", est: 10.8, lo: 7.9, hi: 11.4 },
];
const COOL_MAX = 12;

const stories = [
  {
    id: "wahaj",
    title: "Does greenery really cool a desert city?",
    text: "Wahaj, my satellite study of Jeddah, says yes. The ground cooled by about 1.18 °C for every 30-meter patch that turned green outside the built-up area. It also caught an accurate AI model getting that cooling wrong by up to 7.2 °C.",
    awards: ["Gold medal for best international invention, Seoul 2026", "Special awards from Thailand, Taiwan and Hong Kong", "Special medal for breakthrough invention", "Poster finalist, Saudi HPC/AI Conference 2026, KAUST"],
    links: [
      { label: "Read the research", url: "https://doi.org/10.5281/zenodo.23168529" },
      { label: "See the awards", url: "https://x.com/nelmkt/status/2130191466756493548" },
      { label: "See the KAUST result", url: "/proof/kaust-hpcai-finalist.png" },
    ],
  },
  {
    id: "aykah",
    title: "What if the bin did the explaining?",
    text: "I asked 222 people about waste in Jeddah. 72% blamed a lack of public awareness, and 82% backed smarter technology. So I invented Aykah, a bin with a screen that shows you what to do. It runs on solar power, senses how full it is and filters odors. I built the first one in high school with about 504 SAR of electronics.",
    awards: ["Patent No. SA495068330", "UN Young Researchers Award at 16, youngest of 209", "Bronze medal at i3EC 2026, Malaysia", "National recognition from two Saudi government bodies"],
    links: [
      { label: "See how it works", url: "https://github.com/nelmkt/Smart-Bin-Aykah#how-it-works" },
      { label: "Read the news story", url: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution" },
      { label: "See the award", url: "/proof/unccd-cop16-young-researchers.jpg" },
    ],
  },
];

export default function Portfolio({ home = "en" }: { home?: Lang }) {
  const [collected, setCollected] = useState<string[]>([]);
  const [active, setActive] = useState("player");
  const [lang, setLang] = useState<Lang>(home);
  const tr = (s: string) => translate(lang, s).replace(/ (?=°)/g, "\u00a0").replace(/ (?=[\d.]+\u00a0°)/g, "\u00a0").replace(/(\d-)(?=meter)/g, "$1\u2060").replace(/( an?) /g, "$1\u00a0").replace(/(SIIF|i3EC|COP16) (?=20\d\d)/g, "$1\u00a0").replace(/(\d{4}) – (\d{4})/g, "$1\u00a0–\u00a0$2").replace(/(\d) (m|km)\b/g, "$1\u00a0$2").replace(/هونغ كونغ/g, "هونغ\u00a0كونغ");
  const ar = lang === "ar";

  // on phones, quest highlights start folded so one card never fills the screen
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    // nelmkt.com/ar/ is always arabic, the main page follows the last choice
    try {
      if (home === "ar" || localStorage.getItem(LANG_KEY) === "ar") {
        setLang("ar");
        applyLang("ar");
      }
    } catch {}
  }, [home]);

  useEffect(() => {
    // the back button can return to /ar/ after a switch to english
    const sync = () => {
      if (!location.pathname.startsWith("/ar")) return;
      setLang("ar");
      applyLang("ar");
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    // a link straight to a section: the page changes height while its fonts come in, the phone layout folds
    // and a view gets chosen on the enter page, so stay with the section until the visitor moves
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const go = () => target.scrollIntoView({ behavior: "instant" });
    const size = new ResizeObserver(go);
    size.observe(document.body);
    window.addEventListener("load", go);
    const entering = () => !!document.querySelector(".start-screen")?.getClientRects().length;
    const moves = ["wheel", "touchstart", "pointerdown", "keydown"];
    let end: ReturnType<typeof setTimeout>;
    const moved = () => (entering() ? wait() : stop());
    const wait = () => {
      clearTimeout(end);
      end = setTimeout(moved, 8000);
    };
    const stop = () => {
      clearTimeout(end);
      size.disconnect();
      window.removeEventListener("load", go);
      moves.forEach((m) => window.removeEventListener(m, moved));
    };
    moves.forEach((m) => window.addEventListener(m, moved, { passive: true }));
    wait();
    return stop;
  }, []);

  useEffect(() => {
    const title = ar ? TITLE_AR : TITLE_EN;
    const keep = () => {
      if (document.title !== title) document.title = title;
    };
    keep();
    // the title that came with the page can arrive late, the chosen language wins
    const watch = new MutationObserver(keep);
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [ar]);

  function switchLang() {
    const next = ar ? "en" : "ar";
    applyLang(next);
    setLang(next);
    window.history.replaceState(null, "", (next === "ar" ? "/ar/" : "/") + location.search + location.hash);
  }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      if (Array.isArray(saved)) setCollected(saved);
    } catch {}
  }, []);

  const justCollected = useRef(false);
  const onCollect = useCallback((name: string) => {
    justCollected.current = true;
    setCollected((prev) => {
      if (prev.includes(name)) return prev;
      const next = [...prev, name];
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const update = () => {
      const line = Math.min(window.innerHeight * 0.4, 200); // short sections would mark the next one otherwise
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "player";
      for (const s of stages) {
        const el = document.getElementById(s.id);
        if (!el || !el.offsetParent) continue;
        if (atBottom || el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const size = new ResizeObserver(update); // switching version or language changes the page height
    size.observe(document.body);
    return () => {
      size.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // the menu scrolls sideways on phones, so it follows the page and keeps the current section in view
  useEffect(() => {
    const nav = document.querySelector(".hud-nav");
    const on = nav?.querySelector("a.on");
    if (!nav || !on || nav.scrollWidth <= nav.clientWidth) return;
    const [n, b] = [nav.getBoundingClientRect(), on.getBoundingClientRect()];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollBy({ left: b.left + b.width / 2 - n.left - n.width / 2, behavior: calm ? "auto" : "smooth" });
  }, [active, lang]);

  const allUnlocked = collected.length === languages.length;
  useEffect(() => {
    if (allUnlocked && justCollected.current) playFx("gems");
  }, [allUnlocked]);

  return (
    <LangContext.Provider value={lang}>
      <CursorFx />
      <StartScreen />
      <EasterEggs />
      <PageFx />

      <header className="hud">
        <a className="hud-logo" href="#player" aria-label={tr("Back to top")}>
          <span className="hud-p1">P1</span> <Dual a="NELMKT" p="Nelly Almaktoum" />
        </a>
        <nav className="hud-nav" aria-label={tr("Sections")}>
          {stages.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={`${active === s.id ? "on" : ""}${s.pro ? "" : " arcade-only"}`}>
              <span className="code">{s.code}</span> <Dual a={s.label} p={s.pro} />
            </a>
          ))}
        </nav>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={tr("Switch light or dark theme")}>
          <svg className="theme-moon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <svg className="theme-sun" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <button type="button" className="lang-toggle" onClick={switchLang} lang={ar ? "en" : "ar"} aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}>
          {ar ? "EN" : "ع"}
        </button>
        <div className="mode-switch" role="group" aria-label={tr("Choose view")}>
          <button type="button" className="ms-arcade" onClick={() => setMode("arcade")}>
            {tr("ARCADE")}
          </button>
          <button type="button" className="ms-pro" onClick={() => setMode("pro")}>
            {tr("PRO")}
          </button>
        </div>
        <div className="hud-hearts" aria-hidden="true" onClick={tappable}>
          <PixelHeart />
          <PixelHeart />
          <PixelHeart />
        </div>
      </header>

      <main>
        <section id="player" className="stage">
          <StageTag code="1-1" label="PLAYER SELECT" pro="About" />
          <div className="player-grid">
            <div className="box player-portrait" onClick={tappable}>
              <div className="portrait-frame">
                <img className="portrait-img" src="/portrait.jpg" alt={tr("Pixel-art portrait of Nelly")} width={433} height={412} />
                <img className="portrait-photo" src="/photo.jpg" alt={tr("Photo of Nelly Almaktoum")} width={640} height={640} loading="lazy" />
              </div>
              <p className="player-handle">@{profile.handle}</p>
              <p className="player-role">{tr("AI/ML & Green Tech Researcher & Engineer")}</p>
              <div className="xp arcade-only">
                <span>LV</span>
                <div className="xp-bar">
                  <i style={{ width: `${30 + (Math.min(languages.filter((l) => collected.includes(l.name)).length, languages.length) / languages.length) * 70}%` }} />
                </div>
                <span>XP</span>
              </div>
            </div>
            <div className="player-info">
              <h1 className="player-name">
                {profile.name}
                <span className="player-ar">
                  <PixelText text={profile.nameAr} size={13} scale={3} shadow="var(--accent-2)" />
                  <span className="ar-plain" lang="ar">{profile.nameAr}</span>
                </span>
              </h1>
              {(() => {
                const [school, ...badges] = tr(profile.headline).split(" - ");
                return (
                  <div className="player-headline">
                    <p className="hl-school">{school}</p>
                    <ul className="hl-chips">
                      {badges.map((b) => (
                        <li key={b} className="hl-chip"><bdi>{b}</bdi></li>
                      ))}
                    </ul>
                  </div>
                );
              })()}
              <p className="player-tag">{tr(profile.tagline)}</p>
              <div className="cta-row">
                <a className="btn btn-solid pro-only" href={cvPage[ar ? "ar" : "en"]}>
                  {tr("View CV")}
                </a>
                <a className="btn arcade-only" href="#bonus">
                  <PixelIcon name="play" size={12} /> {tr("PLAY BONUS STAGE")}
                </a>
                <a className="btn btn-alt" href="#save">
                  <PixelIcon name="mail" size={12} /> <Dual a="SAVE POINT" p="Get in touch" />
                </a>
              </div>
            </div>
          </div>
          <div className="highlight">
            <span className="highlight-icon" aria-hidden="true">
              <PixelIcon name="star" size={22} />
            </span>
            <div>
              <p className="highlight-title">{tr(profile.highlight)}</p>
              <p className="highlight-detail">{tr(profile.highlightDetail)}</p>
            </div>
          </div>
          <section className="stories" aria-label={tr("Award-winning work")}>
            {stories.map((w) => (
              <article key={w.id} className="box story">
                {w.id === "wahaj" ? (
                  <figure className="story-media story-chart">
                    <figcaption>{tr("Change in ground temperature (°C) by green patches, out of 9. Thin lines are 95% ranges.")}</figcaption>
                    <div className="cool" role="img" aria-label={tr("The more greenery, the cooler the ground: from 2.8 °C cooler with 1–2 green patches to 10.8 °C cooler with 9")}>
                      {cooling.map((d) => (
                        <div key={d.patches} className="cool-col" aria-hidden="true">
                          <span className="cool-x">{d.patches}</span>
                          <span className="cool-track">
                            <i style={{ height: `${(d.est / COOL_MAX) * 100}%` }} />
                            <em style={{ top: `${(d.lo / COOL_MAX) * 100}%`, height: `${((d.hi - d.lo) / COOL_MAX) * 100}%` }} />
                          </span>
                          <b>−{d.est.toFixed(1)}°</b>
                        </div>
                      ))}
                    </div>
                  </figure>
                ) : (
                  <figure className="story-media story-photo">
                    <img src="/projects/aykah-bin.webp" alt={tr("The Aykah smart bin: a metal body with a screen opening on the front, round side lights and a blue leaf logo")} width={1280} height={720} loading="lazy" />
                    <figcaption>
                      <span>{tr("Four systems, one design")}</span>
                      <dl>
                        <div>
                          <dt>{tr("Solar power")}</dt>
                          <dd>{tr("panel on the lid")}</dd>
                        </div>
                        <div>
                          <dt>{tr("Fill sensor")}</dt>
                          <dd>{tr("never touches the waste")}</dd>
                        </div>
                        <div>
                          <dt>{tr("Live screen")}</dt>
                          <dd>{tr("shows you what to do")}</dd>
                        </div>
                        <div>
                          <dt>{tr("Air filter")}</dt>
                          <dd>{tr("cuts the odors")}</dd>
                        </div>
                      </dl>
                    </figcaption>
                  </figure>
                )}
                <h3 aria-level={2}>{tr(w.title)}</h3>
                <p className="story-text">{tr(w.text)}</p>
                <ul>
                  {w.awards.map((x) => (
                    <li key={x}>
                      <PixelIcon name="trophy" size={16} /> <span>{tr(x)}</span>
                    </li>
                  ))}
                </ul>
                <p className="story-links">
                  {w.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                      {tr(l.label)}
                    </a>
                  ))}
                </p>
              </article>
            ))}
            <article className="box story story-post">
              <figure className="story-media">
                <a href={ar ? "/photos/ar/" : "/photos/"}>
                  <img className="awards-photo" src={abroad.photo} alt={tr(abroad.photoAlt)} width={abroad.photoSize[0]} height={abroad.photoSize[1]} loading="lazy" decoding="async" />
                  <img className="awards-pixel" src={abroad.pixel} alt={tr(abroad.pixelAlt)} width={abroad.pixelSize[0]} height={abroad.pixelSize[1]} loading="lazy" decoding="async" />
                </a>
                <figcaption>
                  {tr(abroad.caption)}
                  <a className="photo-post" href={abroad.post.url} target="_blank" rel="noopener noreferrer">
                    {tr(abroad.post.label)}: <span lang="en" dir="ltr">{abroad.post.title}</span>
                  </a>
                </figcaption>
              </figure>
              <div>
                <p className="story-kicker"><Dual a="WORLD MAP" p="My work abroad" /></p>
                <h3 aria-level={2}>{tr(abroad.title)}</h3>
                <dl className="places">
                  {abroad.places.map((x) => (
                    <div key={x.place}>
                      <dt>{tr(x.place)}</dt>
                      <dd>{tr(x.what)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="story-links">
                  <a href={ar ? "/photos/ar/" : "/photos/"}>{tr("See the photos")}</a>
                </p>
              </div>
            </article>
            <a className="stories-all" href="#trophies">
              {tr("View all 18 awards and honors").replace("18", String(trophies.length))}
            </a>
          </section>
          <dl className="box stats">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt>
                  <Dual a={s.label} p={s.pro} />
                </dt>
                <dd>{tr(s.value).replace(/ - /g, "\u00a0- ")}</dd>
              </div>
            ))}
          </dl>
          <div className="box dialog">
            <span className="dialog-name arcade-only">{tr("NELLY")}</span>
            <div className="dialog-text">
            {profile.about.map((p) => (
              <p key={p} className="arcade-only">
                {tr(p)}
              </p>
            ))}
            {profile.aboutPro.map((p) => (
              <p key={p} className="pro-only">
                {tr(p)}
              </p>
            ))}
            </div>
            <div className="dialog-side">
              <p className="chips-label">{tr("FOCUS AREAS")}</p>
              <ul className="chips">
                {profile.interests.map((i) => (
                  <li key={i}>{tr(i)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="bonus" className="stage arcade-only">
          <StageTag code="1-2" label="BONUS STAGE - LANGUAGE RUSH" pro="" />
          <p className="stage-lede">
            {tr("The languages I program in, as collectibles. Jump to collect each one and avoid the bugs.")}
          </p>
          <div className="box game-box">
            <RunnerGame collected={collected} onCollect={onCollect} />
          </div>
          <div className="inventory" aria-label={tr("Collected languages")}>
            {languages.map((l) => {
              const got = collected.includes(l.name);
              return (
                <div key={l.name} className={`inv-slot${got ? " got" : ""}`} title={got ? l.name : tr("Locked")}>
                  <span className="gem" style={{ ["--gem" as string]: l.color }} />
                  <span className="inv-name" dir="ltr">{got ? l.name : "???"}</span>
                </div>
              );
            })}
          </div>
          <CheatBox />
          {allUnlocked && <p className="all-unlocked"><PixelIcon name="star" /> {tr("ALL LANGUAGES UNLOCKED")} <PixelIcon name="star" /></p>}
        </section>

        <section id="quests" className="stage">
          <StageTag code="1-3" label="QUEST LOG" pro="Research & projects" />
          <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
          <div className="quests">
            {quests.map((q, i) => (
              <article key={q.id} className="box quest ramp" style={ramp(i, quests.length)}>
                <a className="quest-media" href={q.url} target="_blank" rel="noreferrer" aria-label={tr(`${q.title} on GitHub`)}>
                  <img
                    src={q.image}
                    alt={tr(q.imageAlt)}
                    width={q.imageSize[0]}
                    height={q.imageSize[1]}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="quest-media-tag" aria-hidden="true">
                    <Dual a="OPEN" p="View project" /> <PixelIcon name="play" size={8} />
                  </span>
                </a>
                <div className="quest-body">
                  <p className="quest-status">
                    <Dual a={q.status} p={q.statusPro} />
                  </p>
                  <h3>
                    <a href={q.url} target="_blank" rel="noreferrer">
                      {ar ? (
                        <><span lang="ar">{q.titleAr}</span> <span className="quest-ar quest-en" lang="en" dir="ltr">{q.title}</span></>
                      ) : (
                        <>{q.title} <span className="quest-ar">- <PixelText text={q.titleAr} size={16} scale={2} /><span className="ar-plain" lang="ar">{q.titleAr}</span></span></>
                      )}
                    </a>
                  </h3>
                  <p>{q.hook && <strong className="quest-hook">{tr(q.hook)} </strong>}{tr(q.summary)}</p>
                  <details className="quest-details" open={!phone}>
                    <summary>
                      <h4>
                        {q.specs ? <Dual a="ABILITIES" p="What it does" /> : <Dual a="OBJECTIVES CLEARED" p="Highlights" />}
                        <span className="quest-count">{q.objectives.length}</span>
                      </h4>
                    </summary>
                    <ul className={q.specs ? "objectives specs" : "objectives"}>
                      {q.objectives.map((o) => (
                        <li key={o}>{q.specs ? <><b>{tr(o).split(": ")[0]}</b><span>{tr(o).split(": ")[1]}</span></> : tr(o)}</li>
                      ))}
                    </ul>
                  </details>
                  <h4><Dual a="LOOT" p="Links" /></h4>
                  <ul className="loot">
                    {q.loot.map((l) => (
                      <li key={l.label}>
                        <a href={l.url} {...(l.url?.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}>
                          <PixelIcon name="gem" size={10} /> {tr(l.label)}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={q.url} target="_blank" rel="noreferrer">
                        <PixelIcon name="gem" size={10} /> {tr("Source on GitHub")}
                      </a>
                    </li>
                  </ul>
                  <ul className="chips small">
                    {q.tags.map((t) => (
                      <li key={t}>{tr(t)}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="trophies" className="stage">
          <StageTag code="1-4" label="TROPHY ROOM" pro="Recognition" />
          {([
            ["award", "AWARDS & MEDALS", "Awards & medals"],
            ["honour", "HONORS", "Honors & recognition"],
          ] as const).map(([g, a, p]) => {
            const list = trophies.filter((t) => t.group === g);
            return (
              <div key={g} className="trophy-group">
                <h3 className="sub-tag"><Dual a={a} p={p} /> <span className="group-count" onClick={tappable}>{list.length}</span></h3>
                <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
                <ol className="trophies">
                  {list.map((t, i) => (
                    <li key={t.title} className={`box trophy ramp ${t.tier}`} style={ramp(i, list.length)}>
                      <span className="trophy-icon" aria-hidden="true">
                        <PixelIcon name={t.tier === "legendary" ? "star" : t.tier === "patent" ? "scroll" : "trophy"} size={26} />
                      </span>
                      <div className="trophy-body">
                        <h3>{tr(t.title).replace(/ (?=\d{4}$)/, "\u00a0").replace(/ - (?=\S+(?:\u00a0\d{4})?$)/, "\u00a0-\u00a0").replace(/ - /g, "\u00a0- ").replace("Hong Kong", "Hong\u00a0Kong")}</h3>
                        {t.medal && (
                          <p className="trophy-medal">
                            <PixelIcon name="star" size={10} /> {tr(t.medal)}
                          </p>
                        )}
                        <p className="trophy-detail">{tr(t.detail)}</p>
                      </div>
                      <div className="trophy-meta">
                        <span className="trophy-date">{tr(t.year)}</span>
                        <span className="trophy-by">{tr(t.by)}</span>
                        {t.proof && (
                          <a className="trophy-proof" href={t.proof} target="_blank" rel="noopener noreferrer">
                            {tr("View proof")} {ar ? "↖" : "↗"}
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </section>

        <section id="academy" className="stage">
          <StageTag code="1-5" label="ACADEMY" pro="Education" />
          <div className="academy">
            {academy.map((a, i) => (
              <div key={a.school} className="box school ramp" style={ramp(i, academy.length)}>
                <p className="school-when">{tr(a.when)}</p>
                <h3>{tr(a.school)}</h3>
                <p className="school-degree">{tr(a.degree)}</p>
                <p className="school-note">{tr(a.note)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="stage">
          <StageTag code="1-6" label="SKILL TREE" pro="Technical skills" />
          <div className="box lang-panel">
            <h3>{tr("LANGUAGES & FRAMEWORKS")}</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name} className={l.name === "Python" ? "star" : undefined}>
                  <span className="gem" style={{ ["--gem" as string]: l.color }} />
                  <span className="lang-name"><bdi dir="ltr">{l.name}</bdi></span>
                  <span className="lang-meter" aria-label={tr(l.tier === "MAIN" ? "Main language" : "Working knowledge")}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={i < l.level ? "on" : ""} />
                    ))}
                  </span>
                  <span className="lang-tier">{l.tier === "MAIN" ? <Dual a="MAIN" p="Proficient" /> : <Dual a="WORKING" p="Working knowledge" />}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
          <div className="branches">
            {skillTree.map((b, i) => (
              <div key={b.branch} className="box branch ramp" style={ramp(i, skillTree.length)}>
                <h3>{ar ? tr(b.branch) : b.branch.toUpperCase()}</h3>
                <ul className="chips">
                  {b.items.map((i) => (
                    <li key={i}>{tr(i)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="party" className="stage">
          <StageTag code="1-7" label="PARTY & GUILDS" pro="Leadership & community" />
          <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
          <ul className="party">
            {party.map((p, i) => (
              <li key={p.role + p.where} className="box member ramp" style={ramp(i, party.length)}>
                <span className="slot">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{tr(p.role)}</h3>
                  <p>{tr(p.where)}</p>
                  <p className="member-when">{tr(p.when)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="cv" className="stage">
          <StageTag code="1-8" label="CHARACTER SHEET" pro="CV" />
          <div className="box cv-card">
            <a className="cv-thumb" href={cvPage[ar ? "ar" : "en"]} aria-label={tr("View my CV")}>
              <img src={ar ? "/cv-preview-ar.webp" : "/cv-preview.webp"} alt="" width={600} height={420} loading="lazy" decoding="async" />
            </a>
            <div className="cv-card-body">
              <h3>
                <Dual a="MY FULL CV" p="My full CV" />
              </h3>
              <p>{tr("Education, research, patent, awards, leadership and activities, all in one place.")}</p>
              <div className="cv-actions">
                <a className="cv-btn primary" href={cvPage[ar ? "ar" : "en"]}>
                  {tr("View CV")}
                </a>
                <a className="cv-btn" href={cvPdfs[ar ? "ar" : "en"]} download>
                  {tr("Download PDF")}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="save" className="stage">
          <StageTag code="1-9" label="SAVE POINT" pro="Contact" />
          <div className="box save">
            <div>
              <h3><Dual a="OPEN TO RESEARCH COLLABORATION" p="Open to research collaboration" /></h3>
              <p>{tr("The quickest way to reach me is LinkedIn or email. I work in Arabic and English.")}</p>
            </div>
          </div>
          <ul className="links">
            {links.map((l, i) => (
              <li key={l.label}>
                <a
                  className="box link ramp"
                  style={ramp(i, links.length)}
                  href={l.url}
                  target={l.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <ContactIcon name={l.label} />
                  <BrandIcon name={l.label} />
                  <span className="link-label">{tr(l.label)}</span>
                  <span className="link-value">{l.value}</span>
                  <PixelIcon name="play" size={10} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p className="thanks arcade-only">{tr("THANKS FOR PLAYING!")}</p>
        <p className="thanks thanks-pro pro-only">{tr("Thanks for stopping by.")}</p>
        <EasterEgg />
        <p className="footer-links">
          <a href={ar ? "/photos/ar/" : "/photos/"}>{tr("Photos")}</a>
        </p>
        <p className="footer-copy">{tr("© 2027 Nelly Almaktoum - Built with React, Next.js, TypeScript, HTML & CSS").replace(/ - /g, "\u00a0- ")}</p>
        <p className="footer-about">
          {tr("Nelly Almaktoum is an AI/ML and green tech researcher and engineer and the youngest United Nations-certified Saudi researcher, a title for excellence in research in the technology sector from UN Open Source Week at the UN Headquarters in New York, June 2025. At 16, she also won the UNCCD COP16 Young Researchers Award for Aykah.")}
        </p>
      </footer>
    </LangContext.Provider>
  );
}

function StageTag({ code, label, pro }: { code: string; label: string; pro: string }) {
  const t = useT();
  const [head, tail] = t(label).split(" - ");
  return (
    // the first one sits above the name, which is the real heading there
    <h2 className="stage-tag" role={code === "1-1" ? "presentation" : undefined}>
      <span className="stage-code arcade-only">
        {t("STAGE")} <bdi dir="ltr">{code}</bdi>
      </span>
      <span className="stage-label">
        <span className="arcade-only">
          {head}
          {tail && <span className="stage-tail"> - {tail}</span>}
        </span>
        <span className="pro-only">{t(pro)}</span>
      </span>
    </h2>
  );
}

function Dual({ a, p }: { a: string; p: string }) {
  const t = useT();
  const line = (s: string) => t(s).replace(/ - /g, "\u00a0- "); // a line never starts with the dash
  return (
    <>
      <span className="arcade-only">{line(a)}</span>
      <span className="pro-only">{line(p)}</span>
    </>
  );
}
