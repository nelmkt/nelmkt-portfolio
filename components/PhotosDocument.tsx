import CvLangSwitch from "./CvLangSwitch";
import type { CvLang } from "./cv";
import { photoRows, photos } from "./photos";
import "../app/cv/cv.css";
import "../app/photos/photos.css";

const TEXT = {
  en: {
    path: "/photos/",
    home: "/",
    back: "← nelmkt.com",
    other: "العربية",
    h1: "Nelly Almaktoum in photos",
    intro: "The youngest UN-certified Saudi researcher, in pictures from the projects and the awards.",
    more: "See the projects and awards",
  },
  ar: {
    path: "/photos/ar/",
    home: "/ar/",
    back: "nelmkt.com →",
    other: "English",
    h1: "نيللي المكتوم في صور",
    intro: "أصغر باحثة سعودية معتمدة من الأمم المتحدة، في صور من المشاريع والجوائز.",
    more: "شاهد المشاريع والجوائز",
  },
} as const;

export default function PhotosDocument({ lang }: { lang: CvLang }) {
  const t = TEXT[lang];
  const other: CvLang = lang === "ar" ? "en" : "ar";
  const gallery = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `https://nelmkt.com${t.path}#gallery`,
    url: `https://nelmkt.com${t.path}`,
    name: t.h1,
    description: t.intro,
    inLanguage: lang,
    about: { "@id": "https://nelmkt.com/#person" },
    isPartOf: { "@id": "https://nelmkt.com/#website" },
    image: photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: `https://nelmkt.com${p.src}`,
      url: `https://nelmkt.com${p.src}`,
      width: p.w,
      height: p.h,
      name: p[lang].alt,
      caption: `${p[lang].title}. ${p[lang].text}`,
      about: { "@id": "https://nelmkt.com/#person" },
    })),
  };
  return (
    <div className="cv-wrap ph-wrap" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallery) }} />
      <nav className="cv-bar" aria-label={t.h1}>
        <a href={t.home} dir="ltr">
          {t.back}
        </a>
        <CvLangSwitch lang={other} href={TEXT[other].path} label={t.other} />
      </nav>
      <main className="ph">
        <h1>{t.h1}</h1>
        <p className="ph-intro">{t.intro}</p>
        {photoRows.map((row) => (
          <div key={row[0].src} className="ph-row">
            {row.map((p) => (
              <figure key={p.src} className="ph-fig" style={{ flexGrow: p.w / p.h }}>
                <img src={p.src} alt={p[lang].alt} width={p.w} height={p.h} loading={row === photoRows[0] ? "eager" : "lazy"} decoding="async" />
                <figcaption>
                  <b>{p[lang].title}</b>
                  <span>{p[lang].text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
        <p className="ph-more">
          <a href={t.home}>{t.more}</a>
        </p>
      </main>
    </div>
  );
}
