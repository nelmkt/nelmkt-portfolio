
export const profile = {
  name: "Nelly Almaktoum",
  nameAr: "نيللي المكتوم",
  handle: "nelmkt",
  headline: "FCIT Student at King Abdulaziz University (Waed ’26) - SIIF 2026 - UNCCD COP16 2024 - IEEE 2025 - Inventor - American Diploma - Mawhiba Alumna",
  tagline:
    "Undergraduate researcher and developer working across software, hardware, data, AI/ML and green tech.",
  about: [
    "As a kid, if I had a question, I kept searching until I knew how and why. I reached the national math olympiad at 13, and at 14 I was spending my evenings reading research papers and teaching myself to code. Now I study computer science at King Abdulaziz University and work as an AI/ML and green tech researcher and engineer.",
    "I started Aykah in high school because I wanted a better bin for the streets of Jeddah. I started Wahaj because I couldn’t find a clear answer to how much trees cool the city and what that costs in water and energy. In my own projects I do the data, the models and the wiring myself, and when the model in Wahaj got the cooling wrong, I published that too.",
    "After my degree I want to do a Ph.D. and stay in research, hopefully with much bigger computers.",
    "I also draw, paint and play a lot of video games, so I made this version of my site look like one.",
  ],
  aboutPro: [
    "As a kid, if I had a question, I kept searching until I knew how and why. I reached the national math olympiad at 13, and at 14 I was spending my evenings reading research papers and teaching myself to code. Now I study computer science at King Abdulaziz University and work as an AI/ML and green tech researcher and engineer.",
    "I started Aykah in high school because I wanted a better bin for the streets of Jeddah. I started Wahaj because I couldn’t find a clear answer to how much trees cool the city and what that costs in water and energy. In my own projects I do the data, the models and the wiring myself, and when the model in Wahaj got the cooling wrong, I published that too.",
    "I want to do a Ph.D. and stay in academia, and I’m especially interested in HPC.",
    "I also draw, paint and play video games, which is where the arcade version of this site comes from.",
  ],
  highlight: "Youngest UN-Certified Saudi Researcher",
  highlightDetail: "Title for excellence in research in the technology sector, UN Open Source Week, UN Headquarters, New York",
  stats: [
    { label: "CLASS", pro: "Role", value: "AI/ML & Green Tech Researcher - Engineer - Inventor" },
    { label: "GUILD", pro: "University", value: "KAU - B.S. Computer Science - Waed track" },
    { label: "BASE", pro: "Location", value: "Jeddah, Saudi Arabia" },
    { label: "LANGS", pro: "Languages", value: "Arabic - English" },
    { label: "MAIN QUEST", pro: "Goal", value: "Ph.D., then academia" },
    { label: "SIDE QUEST", pro: "Outside research", value: "Design & painting" },
  ],
  interests: [
    "AI/ML engineering",
    "Green tech",
    "Full-stack web development",
    "IoT & embedded systems",
    "Neural networks & deep learning",
    "High-performance computing (HPC)",
  ],
};

export type Quest = {
  id: string;
  title: string;
  titleAr: string;
  status: string;
  url: string;
  image: string;
  imageSize: [number, number];
  imageAlt: string;
  summary: string;
  objectives: string[];
  loot: { label: string; url?: string }[];
  tags: string[];
};

export const quests: Quest[] = [
  {
    id: "maeen",
    title: "Maeen",
    titleAr: "مَعين",
    status: "Aug–Oct 2026 - Tech lead, team of five",
    url: "https://github.com/nelmkt/maeen",
    image: "/projects/maeen.webp",
    imageSize: [896, 504],
    imageAlt: "Results chart from Maeen by Nelly Almaktoum’s team: leak detection and correct pipe segment for every leak size, from under 2% of the flow upward",
    summary: "Finds leaks and water-quality problems in pipelines in real time, and explains each alert.",
    objectives: [
      "94.1% accuracy on 5 fault types plus normal operation, against 78.5% for classic threshold rules",
      "Locates faults to within about 110 m on a 5 km line, and typically spots leaks in 5 minutes",
      "Working prototype with a live Arabic/English dashboard, tested on simulated pipeline data",
    ],
    loot: [{ label: "Evaluation report", url: "https://github.com/nelmkt/maeen/blob/main/reports/EVALUATION.md" }],
    tags: ["Python", "scikit-learn", "model evaluation", "FastAPI", "Docker"],
  },
  {
    id: "wahaj",
    title: "Wahaj",
    titleAr: "وهّاج",
    status: "Jun–Oct 2026 - Released - Multiple awards",
    url: "https://github.com/nelmkt/Wahaj-Framework",
    image: "/projects/wahaj.webp",
    imageSize: [1400, 885],
    imageAlt:
      "Results chart from Nelly Almaktoum’s Wahaj research: measured land surface temperature change for each number of greened pixels, relative to matched never-vegetated controls",
    summary: "Measures how much urban greening cools a desert city, and what it costs in desalination energy. Case study: Jeddah.",
    objectives: [
      "Predicts land surface temperature from Landsat 8 with XGBoost (R² 0.795)",
      "Outside the built-up area, the ground cooled by about 1.18 °C per newly greened pixel",
      "3 international awards and 2 medals at SIIF 2026, including gold for best international invention",
    ],
    loot: [
      { label: "Zenodo DOI", url: "https://doi.org/10.5281/zenodo.23168529" },
      { label: "Latest release", url: "https://github.com/nelmkt/Wahaj-Framework/releases/latest" },
    ],
    tags: ["Python", "XGBoost", "Google Earth Engine", "Landsat 8", "model benchmarking"],
  },
  {
    id: "aykah",
    title: "Aykah",
    titleAr: "آيكة",
    status: "Built and working - Patent No. SA495068330 - UN award winner",
    url: "https://github.com/nelmkt/Smart-Bin-Aykah",
    image: "/projects/aykah-bin.webp",
    imageSize: [1280, 720],
    imageAlt: "Aykah, the patented smart bin invented by Nelly Almaktoum: a metal body with a screen opening on the front, round side lights and a blue leaf logo",
    summary: "A smart bin I invented for the streets of Jeddah.",
    objectives: [
      "Screen and lights that guide people as they use it",
      "Powered by a solar panel on the lid",
      "Ultrasonic sensor that measures how full it is without touching the waste",
      "Air filter against odors",
    ],
    loot: [
      { label: "Ask about Aykah", url: "mailto:nelly@nelmkt.com?subject=Aykah" },
      {
        label: "Saudi Gazette",
        url: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
      },
    ],
    tags: ["Solar power", "IoT", "Raspberry Pi"],
  },
];

export const trophies: { year: string; title: string; medal?: string; detail: string; by: string; tier: string; proof?: string; group: "award" | "honour" }[] = [
  {
    year: "Dec 2026",
    title: "Gold Medal for Best International Invention - SIIF 2026",
    group: "award",
    detail: "Thailand’s national research council chose Wahaj as the best international invention at the Seoul International Invention Fair 2026, where I represented Saudi Arabia",
    by: "National Research Council of Thailand (NRCT)",
    tier: "legendary",
    proof: "siif",
  },
  {
    year: "Dec 2024",
    title: "Young Researchers Award - Modern Technologies",
    group: "award",
    proof: "cop16",
    detail:
      "An international panel chose me for Aykah when I was 16, the youngest of 209 researchers and professors from 36 countries",
    by: "United Nations Convention to Combat Desertification (UNCCD COP16)",
    tier: "legendary",
  },
  {
    year: "Dec 2026",
    title: "Special Medal for Breakthrough Invention - SIIF 2026",
    group: "award",
    detail: "A Taiwanese scientific council recognized Wahaj as a breakthrough invention",
    by: "Taiwan - Seoul International Invention Fair 2026",
    tier: "gold",
    proof: "siif",
  },
  {
    year: "Dec 2026",
    title: "International Special Award (Thailand) - SIIF 2026",
    group: "award",
    detail: "For Wahaj, from the same council as the gold medal",
    by: "National Research Council of Thailand (NRCT)",
    tier: "gold",
    proof: "siif",
  },
  {
    year: "Dec 2026",
    title: "International Special Award (Taiwan) - SIIF 2026",
    group: "award",
    detail: "For Wahaj, from a Taiwanese scientific council",
    by: "Taiwan - Seoul International Invention Fair 2026",
    tier: "gold",
    proof: "siif",
  },
  {
    year: "Dec 2026",
    title: "International Special Award (Hong Kong) - SIIF 2026",
    group: "award",
    detail: "Breakthrough Achievement Award for Wahaj, and I was the youngest inventor in the King Abdulaziz University delegation",
    by: "Knowledge Transfer Office, Hong Kong Baptist University",
    tier: "gold",
    proof: "siif",
  },
  {
    year: "Jan 2025",
    title: "3rd Place - IEEE Ideation Competition",
    group: "award",
    proof: "ieee",
    detail:
      "3rd place for best technological innovation in the Ideathon at the 22nd International Learning and Technology Conference (Effat University), as presenter and lead of a team of five",
    by: "IEEE",
    tier: "silver",
  },
  {
    year: "Nov 2026",
    title: "Bronze Medal - i3EC 2026",
    group: "award",
    detail: "International Invention, Innovation & Entrepreneurship Idea Competition 2026, representing King Abdulaziz University with Aykah",
    by: "Kolej Poly-Tech MARA (KPTM), Malaysia",
    tier: "gold",
    proof: "i3ec",
  },
  {
    year: "Jun 2026",
    title: "Certificate of Excellence 2025–2026",
    group: "award",
    proof: "excellence",
    detail: "GPA of 4.5 or higher across two consecutive semesters",
    by: "King Abdulaziz University",
    tier: "gold",
  },
  {
    year: "Jun 2025",
    title: "Youngest UN-Certified Saudi Researcher",
    group: "honour",
    detail: "Title for excellence in research in the technology sector",
    by: "UN Open Source Week, UN Headquarters (New York)",
    tier: "legendary",
  },
  {
    year: "Patent",
    title: "Patent No. SA495068330 - Aykah Smart Bin",
    group: "honour",
    detail: "Solar-powered IoT smart waste management system",
    by: "Inventor: Nelly Almaktoum",
    tier: "patent",
  },
  {
    year: "Nov 2026",
    title: "Poster Finalist - Saudi HPC/AI Conference 2026",
    group: "honour",
    proof: "kaust",
    detail: "Finalist in the student poster session with “When an Accurate Urban Heat Model Cannot Forecast Greening Effects in Jeddah”",
    by: "King Abdullah University of Science and Technology (KAUST)",
    tier: "silver",
  },
  {
    year: "Feb 2022",
    title: "Final Stage - National Mathematics Olympiad",
    group: "honour",
    proof: "olympiad",
    detail: "I represented the Western Region in the fourth edition, and also took part in the National Science and Mathematics Olympiad (NSMO) with Mawhiba",
    by: "Ministry of Education, Saudi Arabia",
    tier: "gold",
  },
  {
    year: "Nov 2026",
    title: "International Recognition - MIICA",
    group: "honour",
    detail: "For Aykah’s bronze-medal entry at i3EC 2026",
    by: "Malaysia Innovation, Invention & Creativity Association (MIICA)",
    tier: "gold",
  },
  {
    year: "Dec 2024",
    title: "National Recognition - NCM",
    group: "honour",
    proof: "https://x.com/NCMKSA/status/1867220237566849266",
    detail: "Official recognition of Aykah among the selected Young Researchers at UNCCD COP16",
    by: "National Center for Meteorology (NCM)",
    tier: "gold",
  },
  {
    year: "Dec 2024",
    title: "National Recognition - MEWA",
    group: "honour",
    detail: "For the Aykah smart bin",
    by: "Ministry of Environment, Water and Agriculture (MEWA)",
    tier: "gold",
  },
  {
    year: "Sep 2026",
    title: "Featured - Saudi Gazette",
    group: "honour",
    proof: "https://saudigazette.com.sa/article/664214/saudi-arabia/how-curiosity-led-a-saudi-teenager-to-develop-a-un-award-winning-smart-waste-management-solution",
    detail: "Feature story on how curiosity led me to invent the Aykah smart bin",
    by: "Saudi Gazette",
    tier: "gold",
  },
  {
    year: "Sep 2026",
    title: "Certificate of Appreciation",
    group: "honour",
    proof: "appreciation",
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
  { branch: "Machine learning", items: ["XGBoost", "random forest & gradient boosting", "model training & benchmarking", "counterfactual testing", "explainable AI", "drift monitoring", "physics-based simulation"] },
  { branch: "Data & tools", items: ["scikit-learn", "pandas", "NumPy", "Matplotlib", "Git", "Docker", "GitHub Actions", "GitHub Pages", "pytest"] },
  { branch: "Hardware", items: ["Raspberry Pi", "embedded systems", "ultrasonic sensors", "LCD & LED interfaces", "solar power systems", "IoT prototyping", "rapid prototyping"] },
];

export const party = [
  { role: "Technical Team Lead", where: "Waed Students Community, KAU", when: "Sep 2026 – Present", proof: "waed" },
  { role: "Webmaster", where: "IEEE KAU SB (Female) Research Community, 2027 term", when: "Nov 2026 – Present" },
  { role: "Tech Department Member", where: "IEEE, 2027 term", when: "Oct 2026 – Present" },
  { role: "Tech Department Vice Leader", where: "Programming Club, 2027 term", when: "Oct 2026 – Present" },
  { role: "Tech Department Vice Leader", where: "Microsoft Learn Student Ambassadors Club (LSAC), KAU", when: "Oct 2026 – Present" },
  { role: "CM Experience Member", where: "Google Developer Groups, KAU", when: "Oct 2026 – Present" },
  { role: "Project Coordinator, Talks X", where: "Engineering Day 2027, KAU", when: "Sep 2026 – Present" },
  { role: "Layout & Design Specialist", where: "Engineering Day 2027 Planning Department", when: "Aug 2026 – Present" },
  { role: "Member", where: "Scientific Research Club, KAU", when: "Sep 2026 – Present" },
  { role: "Coordinator", where: "Annual Waed Workshop & Introductory Meeting 2027", when: "Aug–Sep 2026" },
  { role: "Member", where: "Intellectual & Electronics Sports Club, KAU", when: "Oct 2025 – Jun 2026" },
  { role: "Mawhiba Alumna", where: "Mawhiba: STEM enrichment classes for gifted students, 2022–2025", when: "Jun 2025 – Present" },
];

export const academy = [
  {
    school: "King Abdulaziz University",
    degree: "B.S. Computer Science - FCIT",
    when: "2025–2030 (expected)",
    note: "Waed Distinctive Excellence track for gifted students",
  },
  {
    school: "Dar Al Fikr Schools",
    degree: "American High School Diploma",
    when: "2022–2025",
    note: "Mawhiba Alumna: King Abdulaziz & His Companions Foundation for Giftedness & Creativity",
  },
];

export const links = [
  { label: "LinkedIn", value: "in/nelmkt", url: "https://www.linkedin.com/in/nelmkt/" },
  { label: "Email", value: "nelly@nelmkt.com", url: "mailto:nelly@nelmkt.com" },
  { label: "X", value: "@nelmkt", url: "https://x.com/nelmkt" },
  { label: "GitHub", value: "nelmkt", url: "https://github.com/nelmkt" },
  { label: "ORCID", value: "0009-0007-9887-0280", url: "https://orcid.org/0009-0007-9887-0280" },
  { label: "Google Scholar", value: "Nelly F. Almaktoum", url: "https://scholar.google.com/citations?user=MAgd-b0AAAAJ" },
  { label: "ResearchGate", value: "Nelly-Almaktoum", url: "https://www.researchgate.net/profile/Nelly-Almaktoum" },
];

// ties outside saudi arabia, new york first. sits under the two projects with the seoul photo
export const abroad = {
  title: "My work abroad",
  places: [
    { place: "New York, USA", what: "Title of youngest UN-certified Saudi researcher, received at UN Open Source Week, United Nations Headquarters, June 2025" },
    { place: "Seoul, South Korea", what: "Represented Saudi Arabia at the Seoul International Invention Fair 2026" },
    { place: "Thailand", what: "Gold medal and special award from the National Research Council" },
    { place: "Taiwan and Hong Kong", what: "Special awards from Taiwan and Hong Kong Baptist University, and Taiwan’s medal for breakthrough invention" },
    { place: "Malaysia", what: "Bronze at i3EC 2026 and recognition from MIICA" },
  ],
  photo: "/nelly-almaktoum-siif-2026-awards.jpg",
  photoSize: [1238, 774],
  photoAlt: "Nelly Almaktoum (نيللي المكتوم) wearing Wahaj’s two medals and holding its award certificates at the Seoul International Invention Fair 2026",
  // the arcade version shows the same moment as pixel art, drawn on the grid of the profile picture
  pixel: "/nelly-almaktoum-awards-pixel.png",
  pixelSize: [1056, 836],
  pixelAlt: "Nelly’s pixel character in Seoul with Wahaj’s two medals and three awards",
  caption: "Nelly Almaktoum with Wahaj’s medals and awards in Seoul, 2026",
  // the post that tells the story of this picture
  post: {
    label: "Read the story on Medium",
    title: "An Accurate Model Can Still Be Wrong",
    url: "https://medium.com/curie-co/what-this-year-taught-me-about-being-wrong-0874cffccfab",
  },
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

export type Picture = { src: string; size: [number, number]; alt: string };

// the pictures behind "View proof". the ones marked page are part of the page from the start, so image search finds them.
// the others only load on a click: they carry other people's names or faces
export const proofs: Record<string, { title: string; pictures: Picture[]; link?: { label: string; url: string }; page?: boolean }> = {
  siif: {
    title: "Wahaj’s awards from SIIF 2026",
    pictures: [
      { src: "/nelly-almaktoum-siif-2026-awards.jpg", size: [1238, 774], alt: abroad.photoAlt },
      { src: "/proof/nelly-almaktoum-wahaj-stand-siif-2026.jpg", size: [1400, 1501], alt: "Nelly Almaktoum’s Wahaj stand at the Seoul International Invention Fair 2026, under the Saudi Arabia banner" },
    ],
    link: { label: "See the post on X", url: "https://x.com/nelmkt/status/2130191466756493548" },
    page: true,
  },
  cop16: {
    title: "Young Researchers at UNCCD COP16",
    pictures: [{ src: "/proof/unccd-cop16-young-researchers.jpg", size: [1431, 782], alt: "The researchers selected at UNCCD COP16, Nelly Almaktoum among them" }],
  },
  ieee: {
    title: "IEEE Ideation Competition, January 2025",
    pictures: [{ src: "/proof/ieee-ideation-effat.jpg", size: [480, 327], alt: "Nelly Almaktoum’s certificate for 3rd place in the Ideathon at Effat University, January 2025" }],
    page: true,
  },
  i3ec: {
    title: "Bronze medal, i3EC 2026",
    pictures: [{ src: "/proof/i3ec-26-bronze-certificate.jpg", size: [1073, 1512], alt: "Nelly Almaktoum’s bronze certificate for the Aykah smart bin from i3EC 2026 in Malaysia" }],
    page: true,
  },
  excellence: {
    title: "Certificate of Excellence 2025–2026",
    pictures: [{ src: "/proof/kau-academic-excellence.jpg", size: [479, 321], alt: "Nelly Almaktoum’s Certificate of Excellence from King Abdulaziz University" }],
  },
  kaust: {
    title: "Poster finalist at KAUST, November 2026",
    pictures: [{ src: "/proof/kaust-hpcai-finalist.png", size: [1200, 1643], alt: "Email from the poster session chair of the Saudi HPC/AI Conference 2026 naming Nelly Almaktoum’s poster as a finalist" }],
  },
  olympiad: {
    title: "National Mathematics Olympiad, 2022",
    pictures: [{ src: "/proof/math-olympiad-2022.jpg", size: [471, 358], alt: "Nelly Almaktoum’s certificate for reaching the final stage of the National Mathematics Olympiad 2022" }],
    page: true,
  },
  waed: {
    title: "Presenting the team’s goals, September 2026",
    pictures: [{ src: "/proof/nelly-almaktoum-waed-presentation-2026.jpg", size: [635, 611], alt: "Nelly Almaktoum presenting the Waed Students Community technical team’s goals to the deanship at King Abdulaziz University, September 2026" }],
    link: { label: "See the post on X", url: "https://x.com/nelmkt/status/2104265709354139674" },
    page: true,
  },
  appreciation: {
    title: "Certificate of Appreciation",
    pictures: [{ src: "/proof/kau-appreciation.jpg", size: [480, 356], alt: "Nelly Almaktoum’s Certificate of Appreciation from King Abdulaziz University" }],
  },
};
