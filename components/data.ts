
export const profile = {
  name: "Nelly Almaktoum",
  nameAr: "نيللي المكتوم",
  handle: "nelmkt",
  headline: "FCIT Student at King Abdulaziz University (Waed ’26) - SIIF ’26 - UNCCD COP16 ’24 - IEEE ’25 - Inventor - American Diploma - Mawhiba Alumna",
  tagline:
    "Undergraduate researcher and developer working across software, hardware, data and AI/ML.",
  about: [
    "I'm a computer science student at King Abdulaziz University and an undergraduate researcher in machine learning and remote sensing. I like problems that sit between code and the real world, and I build my projects end to end, from the data pipeline to the hardware.",
    "In 2026 that meant Wahaj, a framework that measures from satellite data how much urban greening actually cools Jeddah, and Maeen, which catches pipeline leaks in real time. Wahaj won three international awards and two medals at the Seoul International Invention Fair 2026. Before that I designed and built Aykah, a patented solar-powered smart bin.",
    "I care about honest, reproducible results, even the ones that don't go my way. Next stop: a Ph.D. and a career in academia, with a growing interest in HPC. My projects are in the Quest Log below.",
    "I'm also an artist, which probably explains why this site looks the way it does.",
  ],
  aboutPro: [
    "I'm a computer science student at King Abdulaziz University and an undergraduate researcher in machine learning and remote sensing. I like problems that sit between code and the real world, and I build my projects end to end, from the data pipeline to the hardware.",
    "In 2026 that meant Wahaj, a framework that measures from satellite data how much urban greening actually cools Jeddah, and Maeen, which catches pipeline leaks in real time. Wahaj won three international awards and two medals at the Seoul International Invention Fair 2026. Before that I designed and built Aykah, a patented solar-powered smart bin.",
    "I care about honest, reproducible results, even the ones that don't go my way. I'm working toward a Ph.D. and a career in academia, with a growing interest in high-performance computing. You'll find my work under Research & projects below.",
  ],
  highlight: "Youngest UN-Certified Saudi Researcher",
  highlightDetail: "Title for excellence in research in the technology sector, UN Open Source Week, New York",
  stats: [
    { label: "CLASS", pro: "Role", value: "ML Researcher - Inventor - Developer" },
    { label: "GUILD", pro: "University", value: "KAU - BS Computer Science - Waed track" },
    { label: "BASE", pro: "Location", value: "Jeddah, Saudi Arabia" },
    { label: "LANGS", pro: "Languages", value: "Arabic - English" },
    { label: "MAIN QUEST", pro: "Goal", value: "Ph.D. → academia" },
    { label: "SIDE QUEST", pro: "Outside research", value: "Design & painting" },
  ],
  interests: [
    "AI/ML engineering",
    "Full-stack web development",
    "IoT & embedded systems",
    "Neural networks & deep learning",
    "High-performance computing (HPC)",
    "Sustainable technology",
  ],
};

export type Quest = {
  id: string;
  title: string;
  titleAr: string;
  status: string;
  statusPro: string;
  url: string;
  image: string;
  imageSize: [number, number];
  imageAlt: string;
  /** short line in bold before the summary */
  hook?: string;
  summary: string;
  /** show objectives as "name: detail" tiles */
  specs?: boolean;
  objectives: string[];
  loot: { label: string; url?: string }[];
  tags: string[];
};

export const quests: Quest[] = [
  {
    id: "maeen",
    title: "Maeen",
    titleAr: "مَعين",
    status: "QUEST COMPLETE - AUG–OCT 2026 - PROTOTYPE READY",
    statusPro: "Aug–Oct 2026 - Prototype complete",
    url: "https://github.com/nelmkt/maeen",
    image: "/projects/maeen.webp",
    imageSize: [896, 504],
    imageAlt: "Maeen: leak detection and correct pipe segment for every leak size, from under 2% of the flow upward",
    summary: "Finds leaks and water-quality problems in pipelines in real time, and explains each alert.",
    objectives: [
      "94.1% accuracy across 6 fault types, against 78.5% for classic threshold rules",
      "Locates faults to within about 110 m on a 5 km line, and typically spots leaks in 5 minutes",
      "Working prototype with a live Arabic/English dashboard, tested on simulated pipeline data",
    ],
    loot: [{ label: "Evaluation report", url: "https://github.com/nelmkt/maeen/blob/main/reports/EVALUATION.md" }],
    tags: ["Python", "scikit-learn", "Model evaluation", "FastAPI", "Docker"],
  },
  {
    id: "wahaj",
    title: "Wahaj",
    titleAr: "وهّاج",
    status: "MAIN QUEST - JUN–OCT 2026 - RELEASED - MULTI-AWARD",
    statusPro: "Jun–Oct 2026 - Released - Multiple awards",
    url: "https://github.com/nelmkt/Wahaj-Framework",
    image: "/projects/wahaj.webp",
    imageSize: [1400, 885],
    imageAlt:
      "Wahaj: measured land surface temperature change for each number of greened pixels, relative to matched never-vegetated controls",
    summary: "Measures how much urban greening cools a desert city, and what it costs in desalination energy. Case study: Jeddah.",
    objectives: [
      "Predicts land surface temperature from Landsat 8 with XGBoost (R² 0.795)",
      "Each newly greened pixel outside the built-up area cooled by about 1.18 °C",
      "3 international awards and 2 medals at SIIF 2026, including gold for best international invention",
    ],
    loot: [
      { label: "Zenodo DOI", url: "https://doi.org/10.5281/zenodo.23168529" },
      { label: "Latest release", url: "https://github.com/nelmkt/Wahaj-Framework/releases/latest" },
    ],
    tags: ["Python", "XGBoost", "Google Earth Engine", "Landsat 8", "Model benchmarking"],
  },
  {
    id: "aykah",
    title: "Aykah",
    titleAr: "آيكة",
    status: "BUILT AND WORKING - PATENT SA49506833 - UN AWARD WINNER",
    statusPro: "Built and working - Patent No. SA49506833 - UN award winner",
    url: "https://github.com/nelmkt/Smart-Bin-Aykah",
    image: "/projects/aykah-bin.webp",
    imageSize: [1280, 720],
    imageAlt: "The Aykah smart bin: a metal body with a screen opening on the front, round side lights and a blue leaf logo",
    hook: "The bin that shows you how.",
    summary: "A smart bin with a screen that guides people. It runs on sunlight, senses how full it is and filters odours.",
    specs: true,
    objectives: [
      "Screen and lights: guide people as they use it",
      "Solar lid: powers the bin from the sun",
      "Fill sensing: ultrasonic, never touches the waste",
      "Low cost: about 504 SAR of electronics",
    ],
    loot: [
      { label: "Ask about Aykah", url: "mailto:nelly@nelmkt.com?subject=Aykah" },
      {
        label: "Saudi Gazette",
        url: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
      },
    ],
    tags: ["Patented", "UN award winner", "Solar power", "IoT", "Raspberry Pi"],
  },
];

export const trophies: { year: string; title: string; medal?: string; detail: string; by: string; tier: string; proof?: string; group: "award" | "honour" }[] = [
  {
    year: "DEC 2026",
    title: "Gold Medal for Best International Invention - SIIF’26",
    group: "award",
    detail: "Representing Saudi Arabia: Wahaj was named the best international invention across all participating countries at the Seoul International Invention Fair 2026",
    by: "National Research Council of Thailand (NRCT)",
    tier: "legendary",
    proof: "https://x.com/nelmkt/status/2130191466756493548",
  },
  {
    year: "DEC 2024",
    title: "Young Researchers Award - Modern Technologies",
    group: "award",
    proof: "/proof/unccd-cop16-young-researchers.jpg",
    detail:
      "Selected by an international panel and received at 16 for Aykah (youngest of 209 researchers and professors from 36 countries)",
    by: "United Nations Convention to Combat Desertification (UNCCD COP16)",
    tier: "legendary",
  },
  {
    year: "DEC 2026",
    title: "Special Medal for Breakthrough Invention - SIIF’26",
    group: "award",
    detail: "Representing Saudi Arabia: Wahaj was recognized as a breakthrough invention by a Taiwanese scientific council",
    by: "Taiwan - Seoul International Invention Fair 2026",
    tier: "gold",
    proof: "https://x.com/nelmkt/status/2130191466756493548",
  },
  {
    year: "DEC 2026",
    title: "International Special Award (Thailand) - SIIF’26",
    group: "award",
    detail: "Representing Saudi Arabia: special award for Wahaj from Thailand’s national research council",
    by: "National Research Council of Thailand (NRCT)",
    tier: "gold",
    proof: "https://x.com/nelmkt/status/2130191466756493548",
  },
  {
    year: "DEC 2026",
    title: "International Special Award (Taiwan) - SIIF’26",
    group: "award",
    detail: "Representing Saudi Arabia: special award for Wahaj from a Taiwanese scientific council",
    by: "Taiwan - Seoul International Invention Fair 2026",
    tier: "gold",
    proof: "https://x.com/nelmkt/status/2130191466756493548",
  },
  {
    year: "DEC 2026",
    title: "International Special Award (Hong Kong) - SIIF’26",
    group: "award",
    detail: "Representing Saudi Arabia: excellence in research and invention, for Wahaj. Youngest inventor in the King Abdulaziz University delegation",
    by: "Hong Kong - Seoul International Invention Fair 2026",
    tier: "gold",
    proof: "https://x.com/nelmkt/status/2130191466756493548",
  },
  {
    year: "JAN 2025",
    title: "IEEE Ideation Competition - 3rd Place",
    group: "award",
    proof: "/proof/ieee-ideation-effat.jpg",
    detail:
      "3rd place for best technological innovation in the Ideathon at the 22nd International Learning and Technology Conference (Effat University), as presenter and team lead of five",
    by: "IEEE",
    tier: "silver",
  },
  {
    year: "NOV 2026",
    title: "Bronze Medal - i3EC’26",
    group: "award",
    detail: "International Invention, Innovation & Entrepreneurship Idea Competition 2026, representing King Abdulaziz University with Aykah",
    by: "Kolej Poly-Tech MARA (KPTM), Malaysia",
    tier: "gold",
    proof: "/proof/i3ec-26-bronze-certificate.jpg",
  },
  {
    year: "JUN 2026",
    title: "Certificate of Excellence 2025–2026",
    group: "award",
    proof: "/proof/kau-academic-excellence.jpg",
    detail: "GPA of 4.5 or higher across two consecutive semesters",
    by: "King Abdulaziz University",
    tier: "gold",
  },
  {
    year: "JUN 2025",
    title: "Youngest UN-Certified Saudi Researcher",
    group: "honour",
    detail: "Title for excellence in research in the technology sector",
    by: "UN Open Source Week, UN Headquarters (New York)",
    tier: "legendary",
  },
  {
    year: "PATENT",
    title: "Patent No. SA49506833 - Aykah Smart Bin",
    group: "honour",
    detail: "Patent No. SA49506833 for Aykah, the solar-powered IoT smart waste management system",
    by: "Inventor: Nelly Almaktoum",
    tier: "patent",
  },
  {
    year: "NOV 2026",
    title: "Poster Finalist - Saudi HPC/AI Conference 2026",
    group: "honour",
    proof: "/proof/kaust-hpcai-finalist.png",
    detail: "Finalist in the student poster session with “When an Accurate Urban Heat Model Cannot Forecast Greening Effects in Jeddah”",
    by: "King Abdullah University of Science and Technology (KAUST)",
    tier: "silver",
  },
  {
    year: "FEB 2022",
    title: "National Mathematics Olympiad - Final Stage",
    group: "honour",
    proof: "/proof/math-olympiad-2022.jpg",
    detail: "Representing the Western Region in the competition’s fourth edition; also part of the National Science and Mathematics Olympiad (NSMO) with Mawhiba",
    by: "Ministry of Education, Saudi Arabia",
    tier: "gold",
  },
  {
    year: "NOV 2026",
    title: "International Recognition - MIICA",
    group: "honour",
    detail: "Recognized for Aykah’s bronze-medal entry at i3EC’26, representing King Abdulaziz University",
    by: "Malaysia Innovation, Invention & Creativity Association (MIICA)",
    tier: "gold",
  },
  {
    year: "DEC 2024",
    title: "National Recognition - NCM",
    group: "honour",
    proof: "https://x.com/NCMKSA/status/1867220237566849266",
    detail: "Official recognition of Aykah among the selected Young Researchers at UNCCD COP16",
    by: "National Center for Meteorology (NCM)",
    tier: "gold",
  },
  {
    year: "DEC 2024",
    title: "National Recognition - MEWA",
    group: "honour",
    detail: "National recognition for the Aykah smart bin",
    by: "Ministry of Environment, Water and Agriculture (MEWA)",
    tier: "gold",
  },
  {
    year: "SEP 2026",
    title: "Featured - Saudi Gazette",
    group: "honour",
    proof: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
    detail: "Feature story on how curiosity led me to invent the Aykah smart bin",
    by: "Saudi Gazette",
    tier: "gold",
  },
  {
    year: "SEP 2026",
    title: "Certificate of Appreciation",
    group: "honour",
    proof: "/proof/kau-appreciation.jpg",
    detail: "For distinguished participation in local and international competitions",
    by: "King Abdulaziz University",
    tier: "silver",
  },
];

export const languages = [
  { name: "Python", short: "PY", color: "#3776AB", tier: "MAIN", level: 5 },
  { name: "Rust", short: "RS", color: "#DEA584", tier: "MAIN", level: 5 },
  { name: "TypeScript", short: "TS", color: "#3178C6", tier: "MAIN", level: 5 },
  { name: "JavaScript", short: "JS", color: "#F7DF1E", tier: "MAIN", level: 5 },
  { name: "Ruby", short: "RB", color: "#CC342D", tier: "MAIN", level: 3 },
  { name: "SQL", short: "SQL", color: "#7CB9E8", tier: "WORKING", level: 3 },
  { name: "Java", short: "JV", color: "#E76F00", tier: "WORKING", level: 3 },
  { name: "React", short: "RE", color: "#61DAFB", tier: "WORKING", level: 3 },
  { name: "C++", short: "C++", color: "#00599C", tier: "WORKING", level: 2 },
  { name: "C#", short: "C#", color: "#512BD4", tier: "WORKING", level: 2 },
] as const;

export const skillTree = [
  { branch: "Web development", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "Node.js", "FastAPI & REST APIs", "Pydantic", "WebSockets", "SQLite", "Arabic RTL interfaces"] },
  { branch: "Machine learning", items: ["XGBoost", "Random forest & gradient boosting", "Model training & benchmarking", "Counterfactual testing", "Explainable AI", "Drift monitoring", "Physics-based simulation"] },
  { branch: "Data & tools", items: ["scikit-learn", "pandas", "NumPy", "Matplotlib", "Git", "Docker", "GitHub Actions", "GitHub Pages", "pytest"] },
  { branch: "Hardware", items: ["Raspberry Pi", "Embedded systems", "Ultrasonic sensors", "LCD & LED interfaces", "Solar power systems", "IoT prototyping", "Rapid prototyping"] },
];

export const party = [
  { role: "Technical Team Lead", where: "Waed Students Community, King Abdulaziz University", when: "Sep 2026 – now" },
  { role: "Webmaster", where: "IEEE KAU SB (Female) Research Community, 2027 term", when: "Nov 2026 – now" },
  { role: "Tech Department Member", where: "IEEE, 2027 term", when: "Oct 2026 – now" },
  { role: "Tech Department Vice Leader", where: "Programming Club, 2027 term", when: "Oct 2026 – now" },
  { role: "Tech Department Vice Leader", where: "Microsoft Learn Student Ambassadors Club (LSAC), KAU", when: "Oct 2026 – now" },
  { role: "CM Experience Member", where: "Google Developer Groups, KAU", when: "Oct 2026 – now" },
  { role: "Project Coordinator, Talks X", where: "Engineering Day 2027, KAU", when: "Sep 2026 – now" },
  { role: "Layout & Design Specialist", where: "Engineering Day 2027 Planning Department", when: "Aug 2026 – now" },
  { role: "Member", where: "Scientific Research Club, KAU", when: "Sep 2026 – now" },
  { role: "Coordinator", where: "Annual Waed Workshop 2027", when: "Aug – Sep 2026" },
  { role: "Member", where: "Intellectual & Electronics Sports Club, KAU", when: "Oct 2025 – Jun 2026" },
  { role: "Mawhiba Alumna", where: "Mawhiba: STEM enrichment classes for gifted students, 2022–2025", when: "Jun 2025 – now" },
];

export const academy = [
  {
    school: "King Abdulaziz University",
    degree: "BS, Computer Science - FCIT",
    when: "2025 – 2030",
    note: "Waed: Distinctive Excellence track for gifted students",
  },
  {
    school: "Dar Al Fikr Schools",
    degree: "American High School Diploma",
    when: "2022 – 2025",
    note: "Mawhiba Alumna: King Abdulaziz & His Companions Foundation for Giftedness & Creativity",
  },
];

export const links = [
  { label: "LinkedIn", value: "in/nelmkt", url: "https://www.linkedin.com/in/nelmkt/" },
  { label: "Email", value: "nelly@nelmkt.com", url: "mailto:nelly@nelmkt.com" },
  { label: "X", value: "@nelmkt", url: "https://x.com/nelmkt" },
  { label: "GitHub", value: "nelmkt", url: "https://github.com/nelmkt" },
  { label: "Medium", value: "@scifinel", url: "https://medium.com/@scifinel" },
  { label: "ORCID", value: "0009-0007-9887-0280", url: "https://orcid.org/0009-0007-9887-0280" },
  { label: "Google Scholar", value: "Nelly F. Almaktoum", url: "https://scholar.google.com/citations?user=MAgd-b0AAAAJ" },
  { label: "ResearchGate", value: "Nelly-Almaktoum", url: "https://www.researchgate.net/profile/Nelly-Almaktoum" },
];

// newest article, shown with the seoul photo. also goes into the search data
export const article = {
  title: "What This Year Taught Me About Being Wrong",
  text: "Three international awards, two medals, a patent, and the result I almost didn’t share.",
  url: "https://medium.com/@scifinel/what-this-year-taught-me-about-being-wrong-0874cffccfab",
  date: "2026-12-18",
  photo: "/nelly-almaktoum-siif-2026-awards.jpg",
  photoSize: [1238, 774],
  photoAlt: "Nelly Almaktoum (نيللي المكتوم) holding Wahaj’s medals and award certificates at the Seoul International Invention Fair 2026",
  caption: "Nelly Almaktoum with Wahaj’s medals and awards in Seoul, 2026",
};

export const stages = [
  { id: "player", code: "1-1", label: "PLAYER", pro: "About" },
  { id: "bonus", code: "1-2", label: "BONUS", pro: "" },
  { id: "quests", code: "1-3", label: "QUESTS", pro: "Projects" },
  { id: "trophies", code: "1-4", label: "TROPHIES", pro: "Recognition" },
  { id: "academy", code: "1-5", label: "ACADEMY", pro: "Education" },
  { id: "skills", code: "1-6", label: "SKILLS", pro: "Skills" },
  { id: "party", code: "1-7", label: "PARTY", pro: "Leadership" },
  { id: "cv", code: "1-8", label: "CV", pro: "CV" },
  { id: "save", code: "1-9", label: "SAVE", pro: "Contact" },
];
