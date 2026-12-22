"use client";

import { useCallback, useEffect, useState } from "react";
import EasterEggs from "./EasterEggs";
import BrandIcon from "./BrandIcon";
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
import { academy, languages, links, party, profile, quests, skillTree, stages, trophies } from "./data";

const STORE_KEY = "nelmkt-collected";

const ramp = (i: number, n: number) => ({ ["--t" as string]: n > 1 ? i / (n - 1) : 0 });

const isMedal = (t: (typeof trophies)[number]) => t.group === "award" && /medal/i.test(t.title);
// each trophy lands in exactly one bucket, so the four always add up to the total
const tally = [
  { key: "award", label: "awards", n: trophies.filter((t) => t.group === "award" && !isMedal(t)).length, note: "Three at SIIF ’26, then UNCCD COP16, IEEE and KAU" },
  { key: "medal", label: "medals", n: trophies.filter(isMedal).length, note: "Gold and special at SIIF ’26, bronze at i3EC ’26" },
  { key: "honour", label: "honours", n: trophies.filter((t) => t.group === "honour" && t.tier !== "patent").length, note: "The UN title, KAUST poster final, maths olympiad final and more" },
  { key: "patent", label: "patent", n: trophies.filter((t) => t.tier === "patent").length, note: "Aykah smart bin, No. SA49506833" },
];

export default function Portfolio() {
  const [collected, setCollected] = useState<string[]>([]);
  const [active, setActive] = useState("player");
  const [lang, setLang] = useState<Lang>("en");
  const tr = (s: string) => translate(lang, s);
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
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "ar") {
        setLang(saved);
        applyLang(saved);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const title = ar ? TITLE_AR : TITLE_EN;
    document.title = title;
    const id = setTimeout(() => (document.title = title), 50);
    return () => clearTimeout(id);
  }, [ar]);

  function switchLang() {
    const next = ar ? "en" : "ar";
    applyLang(next);
    setLang(next);
  }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      if (Array.isArray(saved)) setCollected(saved);
    } catch {}
  }, []);

  const onCollect = useCallback((name: string) => {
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
      const line = window.innerHeight * 0.4;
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
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const allUnlocked = collected.length === languages.length;

  return (
    <LangContext.Provider value={lang}>
      <CursorFx />
      <StartScreen />
      <EasterEggs />
      <PageFx />

      <header className="hud">
        <a className="hud-logo" href="#player" aria-label="Back to top">
          <span className="hud-p1">P1</span> <Dual a="NELMKT" p="Nelly Almaktoum" />
        </a>
        <nav className="hud-nav" aria-label="Stages">
          {stages.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={`${active === s.id ? "on" : ""}${s.pro ? "" : " arcade-only"}`}>
              <span className="code">{s.code}</span> <Dual a={s.label} p={s.pro} />
            </a>
          ))}
        </nav>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Switch light or dark theme">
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
        <div className="mode-switch" role="group" aria-label="Choose view">
          <button type="button" className="ms-arcade" onClick={() => setMode("arcade")}>
            {tr("ARCADE")}
          </button>
          <button type="button" className="ms-pro" onClick={() => setMode("pro")}>
            {tr("PRO")}
          </button>
        </div>
        <div className="hud-hearts" aria-hidden="true">
          <PixelHeart />
          <PixelHeart />
          <PixelHeart />
        </div>
      </header>

      <main>
        <section id="player" className="stage">
          <StageTag code="1-1" label="PLAYER SELECT" pro="About" />
          <div className="player-grid">
            <div className="box player-portrait">
              <div className="portrait-frame">
                <img className="portrait-img" src="/portrait.jpg" alt="Pixel-art portrait of Nelly" width={433} height={412} />
                <img className="portrait-photo" src="/photo.jpg" alt={tr("Photo of Nelly Almaktoum")} width={640} height={640} loading="lazy" />
              </div>
              <p className="player-handle">@{profile.handle}</p>
              <p className="player-role">{tr("ML Researcher & Inventor")}</p>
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
              <div className="highlight">
                <span className="highlight-icon" aria-hidden="true">
                  <PixelIcon name="star" size={22} />
                </span>
                <div>
                  <p className="highlight-title">{tr(profile.highlight)}</p>
                  <p className="highlight-detail">{tr(profile.highlightDetail)}</p>
                </div>
              </div>
              <a className="tally" href="#trophies">
                <p className="tally-total">
                  <b>{trophies.length}</b> <span>{tr("awards and honours")}</span>
                </p>
                <span className="tally-strip" aria-hidden="true">
                  {tally.flatMap((t) => Array.from({ length: t.n }, (_, i) => <i key={t.key + i} className={`tally-${t.key}`} />))}
                </span>
                <ul>
                  {tally.map((t) => (
                    <li key={t.key} className={`tally-${t.key}`}>
                      <p className="tally-head">
                        <b>{t.n}</b> <span>{tr(t.label)}</span>
                      </p>
                      <p className="tally-note">{tr(t.note)}</p>
                    </li>
                  ))}
                </ul>
              </a>
              <dl className="box stats">
                {profile.stats.map((s) => (
                  <div key={s.label}>
                    <dt>
                      <Dual a={s.label} p={s.pro} />
                    </dt>
                    <dd>{tr(s.value)}</dd>
                  </div>
                ))}
              </dl>
              <div className="cta-row">
                <a className="btn arcade-only" href="#bonus">
                  <PixelIcon name="play" size={12} /> {tr("PLAY BONUS STAGE")}
                </a>
                <a className="btn btn-alt" href="#save">
                  <PixelIcon name="mail" size={12} /> <Dual a="SAVE POINT" p="Get in touch" />
                </a>
              </div>
            </div>
          </div>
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
          <div className="inventory" aria-label="Collected languages">
            {languages.map((l) => {
              const got = collected.includes(l.name);
              return (
                <div key={l.name} className={`inv-slot${got ? " got" : ""}`} title={got ? l.name : tr("Locked")}>
                  <span className="gem" style={{ ["--gem" as string]: l.color }} />
                  <span className="inv-name">{got ? l.name : "???"}</span>
                </div>
              );
            })}
          </div>
          {allUnlocked && <p className="all-unlocked"><PixelIcon name="star" /> {tr("ALL LANGUAGES UNLOCKED")} <PixelIcon name="star" /></p>}
        </section>

        <section id="quests" className="stage">
          <StageTag code="1-3" label="QUEST LOG" pro="Research & projects" />
          <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
          <div className="quests">
            {quests.map((q, i) => (
              <article key={q.id} className="box quest ramp" style={ramp(i, quests.length)}>
                <a className="quest-media" href={q.url} target="_blank" rel="noreferrer" aria-label={`${q.title} on GitHub`}>
                  <img
                    src={q.image}
                    alt={q.imageAlt}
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
                  <p>{tr(q.summary)}</p>
                  <details className="quest-details" open={!phone}>
                    <summary>
                      <h4>
                        <Dual a="OBJECTIVES CLEARED" p="Highlights" />
                        <span className="quest-count">{q.objectives.length}</span>
                      </h4>
                    </summary>
                    <ul className="objectives">
                      {q.objectives.map((o) => (
                        <li key={o}>{tr(o)}</li>
                      ))}
                    </ul>
                  </details>
                  <h4><Dual a="LOOT" p="Links" /></h4>
                  <ul className="loot">
                    {q.loot.map((l) => (
                      <li key={l.label}>
                        <a href={l.url} target="_blank" rel="noreferrer">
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
            ["honour", "HONOURS", "Honours & recognition"],
          ] as const).map(([g, a, p]) => {
            const list = trophies.filter((t) => t.group === g);
            return (
              <div key={g} className="trophy-group">
                <h3 className="sub-tag"><Dual a={a} p={p} /> <span className="group-count">{list.length}</span></h3>
                <p className="swipe-hint" aria-hidden="true">{tr("Swipe for more →")}</p>
                <ol className="trophies">
                  {list.map((t, i) => (
                    <li key={t.title} className={`box trophy ramp ${t.tier}`} style={ramp(i, list.length)}>
                      <span className="trophy-icon" aria-hidden="true">
                        <PixelIcon name={t.tier === "legendary" ? "star" : t.tier === "patent" ? "scroll" : "trophy"} size={26} />
                      </span>
                      <div className="trophy-body">
                        <h3>{tr(t.title)}</h3>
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
                            {tr("View proof")} ↗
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
            <h3>{tr("LANGUAGES")}</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name} className={collected.includes(l.name) ? "got" : ""}>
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
                <Dual a="MY FULL CV" p="Full CV" />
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
              <h3>{tr("OPEN TO RESEARCH COLLABORATION")}</h3>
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
        <p>{tr("© 2027 Nelly Almaktoum - Built with Next.js, TypeScript, HTML & CSS")}</p>
      </footer>
    </LangContext.Provider>
  );
}

function StageTag({ code, label, pro }: { code: string; label: string; pro: string }) {
  const t = useT();
  return (
    <h2 className="stage-tag">
      <span className="stage-code arcade-only">
        {t("STAGE")} {code}
      </span>
      <span className="stage-label">
        <Dual a={label} p={pro} />
      </span>
    </h2>
  );
}

function Dual({ a, p }: { a: string; p: string }) {
  const t = useT();
  return (
    <>
      <span className="arcade-only">{t(a)}</span>
      <span className="pro-only">{t(p)}</span>
    </>
  );
}
