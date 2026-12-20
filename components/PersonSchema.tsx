import { links } from "./data";

const sameAs = links.filter((l) => l.url.startsWith("https://")).map((l) => l.url);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://nelmkt.com/#person",
  name: "Nelly Almaktoum",
  alternateName: ["نيللي المكتوم", "Nelly F. Almaktoum", "nelmkt"],
  url: "https://nelmkt.com/",
  image: "https://nelmkt.com/portrait.jpg",
  jobTitle: "ML Researcher & Inventor",
  disambiguatingDescription: "Youngest UN-certified Saudi researcher",
  subjectOf: [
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
    "Youngest UN-certified Saudi researcher (أصغر باحثة سعودية معتمدة من الأمم المتحدة), a title won for excellence in research in the technology sector at UN Open Source Week, UN Headquarters, New York. Computer science researcher at King Abdulaziz University working on machine learning, IoT and satellite remote sensing; holder of 18 awards and honours in total, including 9 national and international awards, among them the UNCCD COP16 Young Researchers Award at 16 and of three special awards and two medals at the Seoul International Invention Fair 2026.",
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
  knowsAbout: ["Machine learning", "Artificial intelligence", "Remote sensing", "Causal inference", "Internet of Things", "High-performance computing", "Green technology"],
  award: [
    "Youngest UN-Certified Saudi Researcher, title for excellence in research in the technology sector, UN Open Source Week, UN Headquarters (New York), June 2025",
    "Young Researchers Award, Modern Technologies, UNCCD COP16 (2024)",
    "International Special Award (Thailand), Seoul International Invention Fair 2026 (NRCT)",
    "International Special Award (Taiwan), Seoul International Invention Fair 2026",
    "International Special Award (Hong Kong), Seoul International Invention Fair 2026",
    "Gold Medal for Best International Invention, Seoul International Invention Fair 2026 (NRCT)",
    "Special Medal for Breakthrough Invention, Seoul International Invention Fair 2026 (Taiwan)",
    "Bronze Medal, International Invention, Innovation & Entrepreneurship Idea Competition 2026 (i3EC’26)",
    "International Recognition, Malaysia Innovation, Invention & Creativity Association (MIICA) 2026",
    "Poster Finalist, Saudi HPC/AI Conference 2026 (KAUST)",
    "IEEE Ideation Competition, 3rd Place (2025)",
    "Academic Excellence Award 2025–2026, King Abdulaziz University",
    "Inventor, Aykah smart bin (Patent No. SA49506833)",
  ],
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
  description: "Portfolio of Nelly Almaktoum, the youngest UN-certified Saudi researcher.",
  mainEntity: { "@id": "https://nelmkt.com/#person" },
  isPartOf: { "@id": "https://nelmkt.com/#website" },
};

export default function PersonSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([person, site, page]) }} />;
}
