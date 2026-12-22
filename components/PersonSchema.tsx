import { article, links, trophies } from "./data";
import { AR } from "./ar";

const sameAs = links.filter((l) => l.url.startsWith("https://")).map((l) => l.url);

const awardsPhoto = {
  "@type": "ImageObject",
  "@id": "https://nelmkt.com/#awards-photo",
  contentUrl: `https://nelmkt.com${article.photo}`,
  url: `https://nelmkt.com${article.photo}`,
  width: article.photoSize[0],
  height: article.photoSize[1],
  name: "Nelly Almaktoum with Wahaj’s awards from the Seoul International Invention Fair 2026",
  caption: `${article.photoAlt}. ${AR[article.caption]}`,
  representativeOfPage: true,
  about: { "@id": "https://nelmkt.com/#person" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://nelmkt.com/#person",
  name: "Nelly Almaktoum",
  alternateName: ["نيللي المكتوم", "Nelly F. Almaktoum", "nelmkt"],
  url: "https://nelmkt.com/",
  image: [awardsPhoto, "https://nelmkt.com/photo.jpg", "https://nelmkt.com/portrait.jpg"],
  jobTitle: "ML Researcher & Inventor",
  disambiguatingDescription: "Youngest UN-certified Saudi researcher",
  subjectOf: [
    { "@id": "https://nelmkt.com/#latest-article" },
    {
      "@type": "NewsArticle",
      headline: "How curiosity led a Saudi teenager to develop a UN award-winning smart waste management solution",
      publisher: { "@type": "Organization", name: "Saudi Gazette" },
      url: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
    },
    {
      "@type": "SocialMediaPosting",
      headline: "Wahaj at the Seoul International Invention Fair 2026: three international special awards and two medals",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2130191466756493548",
    },
    {
      "@type": "SocialMediaPosting",
      headline: "Behind the recognitions are the grit and passion that made them real",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2130749625070244110",
    },
    {
      "@type": "SocialMediaPosting",
      headline: "Qualified for the King Abdulaziz University Ambassadors initiative",
      inLanguage: "ar",
      author: { "@id": "https://nelmkt.com/#person" },
      url: "https://x.com/nelmkt/status/2116921414242467960",
    },
    {
      "@type": "SocialMediaPosting",
      headline: "National Center for Meteorology recognises Aykah among the Young Researchers at UNCCD COP16",
      publisher: { "@type": "Organization", name: "National Center for Meteorology" },
      url: "https://x.com/NCMKSA/status/1867220237566849266",
    },
  ],
  description:
    "Youngest UN-certified Saudi researcher (أصغر باحثة سعودية معتمدة من الأمم المتحدة), a title won for excellence in research in the technology sector at UN Open Source Week, UN Headquarters, New York. Computer science researcher at King Abdulaziz University working on machine learning, IoT and satellite remote sensing; holder of 18 awards and honours in total, including 6 awards and 3 medals, among them the UNCCD COP16 Young Researchers Award at 16 and three international special awards and two medals at the Seoul International Invention Fair 2026. نيللي المكتوم: أصغر باحثة سعودية معتمدة من الأمم المتحدة، حاصلة على 18 جائزة وتكريمًا، منها جائزة الباحثين الشباب في COP16 وثلاث جوائز دولية وميداليتان في معرض سيول الدولي للاختراعات 2026.",
  nationality: { "@type": "Country", name: "Saudi Arabia" },
  homeLocation: { "@type": "Place", name: "Jeddah, Saudi Arabia" },
  affiliation: { "@type": "CollegeOrUniversity", name: "King Abdulaziz University", url: "https://www.kau.edu.sa/" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "King Abdulaziz University" },
    { "@type": "HighSchool", name: "Dar Al Fikr International Schools", address: "Jeddah, Saudi Arabia" },
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "American High School Diploma",
    credentialCategory: "High school diploma",
    recognizedBy: { "@type": "HighSchool", name: "Dar Al Fikr International Schools" },
  },
  knowsAbout: ["Machine learning", "Artificial intelligence", "Remote sensing", "Causal inference", "Internet of Things", "High-performance computing", "Green technology", "Web development", "React", "Next.js", "TypeScript"],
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

const post = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://nelmkt.com/#latest-article",
  headline: article.title,
  description: article.text,
  url: article.url,
  mainEntityOfPage: article.url,
  image: `https://nelmkt.com${article.photo}`,
  datePublished: article.date,
  inLanguage: "en",
  author: { "@type": "Person", "@id": "https://nelmkt.com/#person", name: "Nelly Almaktoum", url: "https://nelmkt.com/" },
  about: { "@id": "https://nelmkt.com/#person" },
  publisher: { "@type": "Organization", name: "Medium", url: "https://medium.com/" },
};

const page = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://nelmkt.com/#profile",
  url: "https://nelmkt.com/",
  name: "Nelly Almaktoum - نيللي المكتوم",
  description: "Portfolio of Nelly Almaktoum, the youngest UN-certified Saudi researcher.",
  mainEntity: { "@id": "https://nelmkt.com/#person" },
  primaryImageOfPage: awardsPhoto,
  dateModified: new Date().toISOString(),
  isPartOf: { "@id": "https://nelmkt.com/#website" },
};

export default function PersonSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([person, post, site, page]) }} />;
}
