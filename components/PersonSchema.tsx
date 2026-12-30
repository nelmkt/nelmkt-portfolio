import { abroad, links, trophies } from "./data";
import { AR } from "./ar";

const sameAs = links.filter((l) => l.url.startsWith("https://")).map((l) => l.url);

const awardsPhoto = {
  "@type": "ImageObject",
  "@id": "https://nelmkt.com/#awards-photo",
  contentUrl: `https://nelmkt.com${abroad.photo}`,
  url: `https://nelmkt.com${abroad.photo}`,
  width: abroad.photoSize[0],
  height: abroad.photoSize[1],
  name: "Nelly Almaktoum with Wahaj’s awards from the Seoul International Invention Fair 2026",
  caption: `${abroad.photoAlt}. ${AR[abroad.caption]}`,
  representativeOfPage: true,
  about: { "@id": "https://nelmkt.com/#person" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://nelmkt.com/#person",
  name: "Nelly Almaktoum",
  alternateName: ["نيللي المكتوم", "Nelly F. Almaktoum", "Nelly Faisal Almaktoum", "نيللي فيصل المكتوم", "nelmkt"],
  url: "https://nelmkt.com/",
  image: [awardsPhoto, "https://nelmkt.com/photo.jpg", "https://nelmkt.com/portrait.jpg"],
  jobTitle: "AI/ML Researcher & Engineer",
  disambiguatingDescription: "AI/ML and green tech researcher and engineer in Jeddah, Saudi Arabia, who received the title of Youngest UN-Certified Saudi Researcher at UN Open Source Week 2025",
  subjectOf: [
    {
      "@type": "BlogPosting",
      headline: abroad.post.title,
      author: { "@id": "https://nelmkt.com/#person" },
      image: { "@id": "https://nelmkt.com/#awards-photo" },
      url: abroad.post.url,
    },
    {
      "@type": "NewsArticle",
      headline: "How curiosity led a Saudi teenager to develop a UN award-winning smart waste management solution",
      publisher: { "@type": "Organization", name: "Saudi Gazette" },
      url: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
    },
    {
      "@type": "CreativeWork",
      headline: "Wahaj at the Seoul International Invention Fair 2026: three international special awards and two medals",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2130191466756493548",
    },
    {
      "@type": "CreativeWork",
      headline: "Behind the recognitions are the grit and passion that made them real",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2130749625070244110",
    },
    {
      "@type": "CreativeWork",
      headline: "Qualified for the King Abdulaziz University Ambassadors initiative",
      inLanguage: "ar",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2116921414242467960",
    },
    {
      "@type": "CreativeWork",
      headline: "National Center for Meteorology recognizes Aykah among the Young Researchers at UNCCD COP16",
      publisher: { "@type": "Organization", name: "National Center for Meteorology" },
      url: "https://x.com/NCMKSA/status/1867220237566849266",
    },
  ],
  description:
    "AI/ML and green tech researcher and engineer at King Abdulaziz University. In June 2025 she received the title of Youngest UN-Certified Saudi Researcher (أصغر باحثة سعودية معتمدة من الأمم المتحدة), for excellence in research in the technology sector, at UN Open Source Week, United Nations Headquarters, New York. Builds machine learning systems and hardware for environmental problems: Wahaj on urban heat, Maeen on pipeline leaks and Aykah, a smart bin (patent application No. SA1020250299). Holder of 18 awards and honors in total, including 6 awards and 3 medals, among them the UNCCD COP16 Young Researchers Award at 16 and three international special awards and two medals at the Seoul International Invention Fair 2026. نيللي المكتوم: باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء. نالت لقب أصغر باحثة سعودية معتمدة من الأمم المتحدة في أسبوع الأمم المتحدة للمصادر المفتوحة بمقر الأمم المتحدة في نيويورك في يونيو 2025، ولها 18 جائزة وتكريمًا، منها جائزة الباحثين الشباب في COP16 وثلاث جوائز دولية وميداليتان في معرض سيؤول الدولي للاختراعات 2026.",
  nationality: { "@type": "Country", name: "Saudi Arabia" },
  homeLocation: { "@type": "Place", name: "Jeddah, Saudi Arabia" },
  affiliation: { "@type": "CollegeOrUniversity", name: "King Abdulaziz University", url: "https://www.kau.edu.sa/" },
  alumniOf: [
    { "@type": "HighSchool", name: "Dar Al Fikr Schools", address: "Jeddah, Saudi Arabia" },
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "American High School Diploma",
    credentialCategory: "High school diploma",
    recognizedBy: { "@type": "HighSchool", name: "Dar Al Fikr Schools" },
  },
  knowsAbout: ["Artificial intelligence", "Machine learning", "Machine learning engineering", "Green technology", "Environmental sustainability", "Causal inference", "Internet of Things", "High-performance computing", "Web development", "React", "Next.js", "TypeScript"],
  award: trophies
    .filter((t) => !t.title.startsWith("Featured"))
    .map((t) => `${t.title} (${t.by}${/\d{4}/.test(t.year) ? `, ${t.year}` : ""}) | ${AR[t.title] ?? t.title}`),
  sameAs,
};

const site = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://nelmkt.com/#website",
  url: "https://nelmkt.com/",
  name: "Nelly Almaktoum",
  alternateName: "nelmkt",
  inLanguage: ["en", "ar"],
  publisher: { "@id": "https://nelmkt.com/#person" },
};

const page = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://nelmkt.com/#profile",
  url: "https://nelmkt.com/",
  name: "Nelly Almaktoum - نيللي المكتوم",
  description: "Portfolio of Nelly Almaktoum, AI/ML and green tech researcher and engineer at King Abdulaziz University.",
  mainEntity: { "@id": "https://nelmkt.com/#person" },
  primaryImageOfPage: awardsPhoto,
  dateModified: new Date().toISOString(),
  isPartOf: { "@id": "https://nelmkt.com/#website" },
};

export default function PersonSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([person, site, page]) }} />;
}
