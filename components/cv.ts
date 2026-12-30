
export type CvEntry = {
  title: string;
  where?: string;
  role?: string;
  date?: string;
  link?: { label: string; url: string };
  bullets?: string[];
};

export type CvLine = { lead: string; text?: string; date?: string; url?: string };

export type CvLang = "en" | "ar";

export const cvPdf = "/Nelly-Almaktoum-CV.pdf";
export const cvPdfAr = "/Nelly-Almaktoum-CV-ar.pdf";
export const cvPage = { en: "/cv/", ar: "/cv/ar/" } as const;
export const cvPdfs = { en: cvPdf, ar: cvPdfAr } as const;

export const cv = {
  name: "Nelly F. Almaktoum",
  title: "FCIT Student | AI/ML & Green Tech Researcher & Engineer",
  contact: [
    { label: "Jeddah, Saudi Arabia" },
    { label: "nelly@nelmkt.com", url: "mailto:nelly@nelmkt.com" },
    { label: "nelmkt.com", url: "https://nelmkt.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nelmkt/" },
    { label: "GitHub", url: "https://github.com/nelmkt" },
    { label: "ORCID", url: "https://orcid.org/0009-0007-9887-0280" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=MAgd-b0AAAAJ" },
  ] as { label: string; url?: string }[],

  profile:
    "AI/ML and green tech researcher and engineer, studying at the Faculty of Computing and Information Technology (FCIT), King Abdulaziz University, on the Waed Distinctive Excellence track and preparing for Ph.D. study and an academic research career in machine learning and AI. I research and build reproducible, interpretable ML systems for environmental and infrastructure problems: urban heat modeling in Wahaj, leak detection from sensor data in Maeen, and the hardware of the Aykah smart bin (patent application No. SA1020250299). In June 2025 I received the title of Youngest UN-Certified Saudi Researcher at UN Open Source Week at the United Nations Headquarters in New York. At COP16 I won the UNCCD Young Researchers Award as the youngest of 209 researchers and professors from 36 countries. My work has also earned awards and medals from Thailand, Taiwan, Hong Kong and Malaysia.",

  researchInterests: [
    { lead: "Research interests", text: "Neural networks and deep learning; green tech and AI for environmental sustainability and resilient infrastructure; representation learning; trustworthy and explainable AI; model evaluation and generalization; high-performance computing (HPC)." },
  ] as CvLine[],

  education: [
    {
      title: "King Abdulaziz University, Jeddah",
      role: "Bachelor’s degree, Faculty of Computing and Information Technology (FCIT)",
      date: "2025 – 2030 (expected)",
      bullets: [
        "Waed Distinctive Excellence track for gifted students (Waed Scholar).",
        "Certificate of Excellence 2025–2026 for a GPA of 4.5 or higher across two consecutive semesters.",
      ],
    },
    {
      title: "Dar Al Fikr Schools, Jeddah",
      role: "American High School Diploma",
      date: "2022 – 2025",
      bullets: [
        "Mawhiba alumna: advanced STEM coursework through the King Abdulaziz & His Companions Foundation for Giftedness & Creativity (2022–2025).",
      ],
    },
  ] as CvEntry[],

  research: [
    {
      title: "Maeen (مَعين): Real-Time Pipeline Leak & Water-Quality Detection",
      role: "Technical lead and developer, five-person team",
      date: "Aug – Oct 2026",
      link: { label: "github.com/nelmkt/maeen", url: "https://github.com/nelmkt/maeen" },
      bullets: [
        "Developed a reproducible ML pipeline for multivariate in-pipe sensor streams (pressure, flow, pH, EC, acoustics and vibration), from physics-aware feature engineering to fault classification, localization and evidence-based alerts.",
        "Physics-aware features with gradient boosting reach 94.1% fault-type accuracy across 6 classes on unseen simulated scenarios, against 78.5% for classic threshold rules, with 0.06 false alarms per day.",
        "Locates faults to the right pair of devices 99.9% of the time, within about 110 m on a 5 km line, with a 5-minute median detection delay for leaks.",
        "Built a working prototype with a FastAPI service, bilingual evidence-based dashboard, model registry, drift monitoring and CI quality gate (Docker, GitHub Actions, pytest).",
      ],
    },
    {
      title: "Wahaj Framework (وهّاج): Urban Greening and Energy Trade-offs",
      role: "Researcher and developer",
      date: "Jun – Oct 2026",
      link: { label: "DOI 10.5281/zenodo.23168529", url: "https://doi.org/10.5281/zenodo.23168529" },
      bullets: [
        "Developed a reproducible Python and Google Earth Engine research framework to study urban greening, surface temperature and desalination energy trade-offs, using Jeddah as a case study.",
        "XGBoost land surface temperature model on Landsat 8: spatial cross-validation R² 0.795 on 19,650 cells, benchmarked against random forest, gradient boosting and linear regression.",
        "Matched-contrast benchmark of −1.18 °C per greened pixel outside the built-up area, with counterfactual gates and robustness tests, plus a NEGI index and a water–energy ledger (about 2.9–5.3 MWh/yr of desalination energy per degree of cooling).",
      ],
    },
    {
      title: "Aykah (آيكة): Solar-Powered IoT Smart Bin",
      role: "Inventor and project lead - Patent application No. SA1020250299",
      date: "Oct 2024 – Mar 2025",
      link: { label: "github.com/nelmkt/Smart-Bin-Aykah", url: "https://github.com/nelmkt/Smart-Bin-Aykah" },
      bullets: [
        "Designed, built and prototyped a low-cost smart bin end to end: Raspberry Pi, ultrasonic fill sensing, LCD interface, LED status indicators, air filtration and solar power.",
        "Grounded in a community survey of 222 participants on waste habits and acceptance of smart waste technology, and developed into a business concept with its own identity.",
        "Won the UNCCD Young Researchers Award at COP16, featured in the Saudi Gazette, and filed as patent application No. SA1020250299.",
      ],
    },
  ] as CvEntry[],

  publications: [
    { lead: "Patent application", text: "No. SA1020250299, Aykah smart waste management system (inventor)", date: "2025" },
    { lead: "Research paper", text: "2nd Conference on Sustainability and Quality of Life, King Abdulaziz University", date: "2026" },
    {
      lead: "Software release",
      text: "Wahaj Framework, Zenodo, DOI 10.5281/zenodo.23168529",
      date: "2026",
      url: "https://doi.org/10.5281/zenodo.23168529",
    },
  ] as CvLine[],

  awards: [
    {
      title: "Youngest UN-Certified Saudi Researcher",
      role: "Title for excellence in research in the technology sector, UN Open Source Week",
      date: "Jun 2025",
      bullets: ["Received at the United Nations Headquarters in New York, USA."],
    },
    {
      title: "25th Annual Graduation Research Seminar & Exhibition",
      role: "Exhibitor, Dar Al Fikr Schools",
      date: "2025",
      bullets: [
        "Showcased a renewable green-energy prototype and organized research booths, leading visitor engagement and presenting to guests and industry professionals.",
      ],
    },
    {
      title: "IEEE Ideation Competition (3rd Place), 22nd International Learning and Technology Conference",
      role: "Presenter and team lead, Effat University",
      date: "Jan 2025",
      bullets: [
        "Won 3rd place for best technological innovation; presented our paper at the Human Machine Fusion (HMF) exhibition to a committee of technology professors and innovators, and led a team of five.",
      ],
    },
    {
      title: "UNCCD Young Researchers Award, COP16",
      role: "Award winner, Modern Technologies category (United Nations Convention to Combat Desertification)",
      date: "Dec 2024",
      bullets: [
        "Youngest of 209 researchers and professors from 36 countries, and one of the seven winners, at age 16.",
        "Also recognized nationally by the Ministry of Environment, Water and Agriculture (MEWA) and the National Center for Meteorology (NCM).",
      ],
    },
  ] as CvEntry[],

  moreAwards: [
    { lead: "International Special Award (Thailand), SIIF 2026", text: "National Research Council of Thailand (NRCT), for Wahaj, representing Saudi Arabia", date: "Dec 2026" },
    { lead: "International Special Award (Taiwan), SIIF 2026", text: "for Wahaj, representing Saudi Arabia", date: "Dec 2026" },
    { lead: "International Special Award (Hong Kong), SIIF 2026", text: "Hong Kong Baptist University, for Wahaj, representing Saudi Arabia; youngest inventor in the KAU delegation", date: "Dec 2026" },
    { lead: "Gold Medal for Best International Invention, SIIF 2026", text: "NRCT, for Wahaj", date: "Dec 2026" },
    { lead: "Special Medal for Breakthrough Invention, SIIF 2026", text: "Taiwan, for Wahaj", date: "Dec 2026" },
    { lead: "Bronze Medal, International Invention, Innovation & Entrepreneurship Idea Competition (i3EC 2026)", text: "representing King Abdulaziz University with Aykah; recognized by the Malaysia Innovation, Invention & Creativity Association (MIICA)", date: "Nov 2026" },
    { lead: "Poster Finalist, Saudi HPC/AI Conference 2026", text: "KAUST, student poster session: “When an Accurate Urban Heat Model Cannot Forecast Greening Effects in Jeddah”", date: "Nov 2026" },
    { lead: "Certificate of Appreciation", text: "KAU, for distinguished participation in local and international competitions", date: "Sep 2026" },
    { lead: "Certificate of Excellence 2025–2026", text: "King Abdulaziz University", date: "Jun 2026" },
    { lead: "National Mathematics Olympiad", text: "final stage, representing the Western Region; National Science and Mathematics Olympiad (NSMO), Mawhiba", date: "Feb 2022" },
    { lead: "Winner of several local hackathons", text: "" },
  ] as CvLine[],

  leadership: [
    { lead: "Technical Team Lead", text: "Waed Students Community, KAU", date: "Sep 2026 – Present" },
    { lead: "Project Coordinator, Talks X", text: "Engineering Day 2027, KAU", date: "Sep 2026 – Present" },
    { lead: "Layout & Design Specialist", text: "Engineering Day 2027 Planning Department", date: "Aug 2026 – Present" },
    { lead: "Webmaster", text: "IEEE KAU SB (Female) Research Community (2027 term)", date: "Nov 2026 – Present" },
    { lead: "Tech Department Member", text: "IEEE (2027 term)", date: "Oct 2026 – Present" },
    { lead: "Tech Department Vice Leader", text: "Programming Club (2027 term)", date: "Oct 2026 – Present" },
    { lead: "Tech Department Vice Leader", text: "Microsoft Learn Student Ambassadors Club (LSAC), KAU", date: "Oct 2026 – Present" },
    { lead: "CM Experience Member", text: "Google Developer Groups, KAU", date: "Oct 2026 – Present" },
    { lead: "Organizer & Event Coordinator", text: "English Language Olympiad (ELO), KAU", date: "Oct 2026" },
    { lead: "Coordinator", text: "Annual Waed Workshop & Introductory Meeting 2027", date: "Aug – Sep 2026" },
    { lead: "Member", text: "Scientific Research Club, KAU", date: "Sep 2026 – Present" },
    { lead: "Member", text: "Intellectual & Electronics Sports Club, KAU", date: "Oct 2025 – Jun 2026" },
  ] as CvLine[],

  events: [
    { lead: "Miyahthon 2027", text: "Saudi Water Authority", date: "2027" },
    { lead: "2nd Conference on Sustainability and Quality of Life", text: "King Abdulaziz University (research paper)", date: "2026" },
    { lead: "Hackathon Al Hareeq", text: "Ministry of Environment, Water & Agriculture", date: "Dec 2025" },
    { lead: "Aramco Consulting Championship", text: "participant", date: "Dec 2025" },
    { lead: "The 2nd Scientific Forum", text: "King Abdulaziz University", date: "Nov 2025" },
  ] as CvLine[],

  submissions: [
    { lead: "Global Sustainability Challenge 2026–27 (Stanford Doerr School of Sustainability and partner universities)", text: "submitted (team 1330)", date: "Oct 2026" },
    { lead: "KAUST Academy Artificial Intelligence Specialization 2026/27", text: "application submitted, under review", date: "Oct 2026" },
    { lead: "2nd International Online Conference on Environments (IOCE 2027), MDPI", text: "abstract submitted (Sciforum-215772)", date: "Oct 2026" },
    { lead: "WAW Global Sustainability Competition 2026", text: "Wahaj paper submitted (Research/Proposals)", date: "Oct 2026" },
    { lead: "Wilkes Climate Innovation Prize 2027, Wilkes Center for Climate Science & Policy, University of Utah", text: "submitted", date: "Oct 2026" },
    { lead: "International Grand Invention, Innovation and Design Expo (IGIIDeation 2027), IIUM", text: "abstract and paper submitted", date: "Oct 2026" },
  ] as CvLine[],

  skills: [
    { lead: "Programming", text: "Python, TypeScript, JavaScript, Rust, Ruby; working knowledge of SQL, C++, C# and Java" },
    {
      lead: "Machine learning & AI",
      text: "PyTorch, XGBoost, scikit-learn, pandas, NumPy, Matplotlib; feature engineering, model training and benchmarking, explainable AI, cross-validation, counterfactual testing, reproducible pipelines, MLOps (model registry, drift monitoring)",
    },
    { lead: "Web & tools", text: "React, Next.js, Tailwind CSS, HTML/CSS, Node.js, FastAPI REST APIs, WebSockets, Pydantic, SQLite, Pyodide; Git, Docker, GitHub Actions, GitHub Pages, pytest, MATLAB" },
    {
      lead: "Hardware & IoT",
      text: "Raspberry Pi, embedded systems, ultrasonic sensors, LCD/LED interfaces, solar power, IoT prototyping",
    },
    {
      lead: "Leadership & communication",
      text: "Committee leadership, event coordination, team leadership, scientific presentation to expert panels, layout and visual design",
    },
    { lead: "Languages", text: "Arabic (native), English (fluent)" },
    { lead: "Interests", text: "Design and painting" },
  ] as CvLine[],
};

export const cvAr: typeof cv = {
  name: "نيللي فيصل المكتوم",
  title: "طالبة في كلية الحاسبات | أبحاث وهندسة الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء",
  contact: [
    { label: "جدة، المملكة العربية السعودية" },
    { label: "nelly@nelmkt.com", url: "mailto:nelly@nelmkt.com" },
    { label: "nelmkt.com", url: "https://nelmkt.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nelmkt/" },
    { label: "GitHub", url: "https://github.com/nelmkt" },
    { label: "ORCID", url: "https://orcid.org/0009-0007-9887-0280" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=MAgd-b0AAAAJ" },
  ],

  profile:
    "باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء، وطالبة في كلية الحاسبات وتقنية المعلومات بجامعة الملك عبدالعزيز ضمن مسار واعد للتميز النوعي، وأسعى إلى دراسة الدكتوراه ومسيرة بحثية أكاديمية في المجال. أبحث في أنظمة تعلّم آلة قابلة للتكرار والتفسير وأبنيها لتحديات البيئة والبنية التحتية: نمذجة الحرارة الحضرية في وهّاج، ورصد تسريبات المياه من بيانات الحساسات في مَعين، وعتاد حاوية آيكة الذكية (طلب براءة اختراع رقم SA1020250299). في يونيو 2025 نلتُ لقب أصغر باحثة سعودية معتمدة من الأمم المتحدة في أسبوع الأمم المتحدة للمصادر المفتوحة بمقر الأمم المتحدة في نيويورك، وفي COP16 فزتُ بجائزة الباحثين الشباب من UNCCD، وكنتُ الأصغر بين 209 باحثين وأساتذة من 36 دولة. كما نالت أعمالي جوائز وميداليات من تايلند وتايوان وهونغ كونغ وماليزيا.",

  researchInterests: [
    { lead: "الاهتمامات البحثية", text: "الشبكات العصبية والتعلّم العميق؛ التقنيات الخضراء وتوظيف الذكاء الاصطناعي للاستدامة البيئية ومرونة البنية التحتية؛ تعلّم التمثيلات؛ الذكاء الاصطناعي الموثوق والقابل للتفسير؛ تقييم النماذج وقدرتها على التعميم؛ الحوسبة عالية الأداء (HPC)." },
  ],

  education: [
    {
      title: "جامعة الملك عبدالعزيز، جدة",
      role: "بكالوريوس، كلية الحاسبات وتقنية المعلومات",
      date: "2025 – 2030 (متوقع)",
      bullets: [
        "مسار واعد للتميز النوعي للطلبة الموهوبين (منحة واعد).",
        "شهادة التفوق الأكاديمي 2025–2026 لتحقيق معدل 4.5 فأعلى في فصلين دراسيين متتاليين.",
      ],
    },
    {
      title: "مدارس دار الفكر، جدة",
      role: "شهادة الثانوية الأمريكية",
      date: "2022 – 2025",
      bullets: [
        "خريجة موهبة: برامج إثرائية متقدمة في العلوم والتقنية عبر مؤسسة الملك عبدالعزيز ورجاله للموهبة والإبداع (2022\u00a0–\u2060\u00a02025).",
      ],
    },
  ],

  research: [
    {
      title: "مَعين: رصد تسريبات خطوط المياه وجودة المياه لحظيًا",
      role: "قائدة تقنية ومطوّرة، ضمن فريق من خمسة أعضاء",
      date: "أغسطس – أكتوبر 2026",
      link: { label: "github.com/nelmkt/maeen", url: "https://github.com/nelmkt/maeen" },
      bullets: [
        "طوّرتُ مسار تعلّم آلة قابلًا للتكرار لقراءات حساسات متعددة داخل الأنابيب (الضغط والتدفق و pH و EC والصوت والاهتزاز)، من استخراج خصائص مبنية على الفيزياء إلى تصنيف الأعطال وتحديد مواقعها وتفسير الإنذارات.",
        "خصائص مبنية على فيزياء الجريان مع التعزيز التدرّجي تحقق دقة 94.1% في تحديد نوع العطل بين 6 فئات على سيناريوهات محاكاة لم يرها النموذج، مقابل 78.5% لقواعد العتبات التقليدية، بمعدل 0.06 إنذار كاذب في اليوم.",
        "يحدد موقع العطل بين الجهازين الصحيحين بنسبة 99.9%، وبدقة تقارب 110 أمتار على خط طوله 5 كم، ويرصد التسريب بوسيط زمني قدره 5 دقائق.",
        "نموذج أولي يعمل بخدمة FastAPI ولوحة متابعة ثنائية اللغة تعرض أدلة كل إنذار، مع سجل للنماذج ومراقبة لانحراف البيانات وبوابة جودة آلية (Docker\u200f، GitHub Actions\u200f، pytest).",
      ],
    },
    {
      title: "إطار وهّاج: الموازنة بين التشجير الحضري والطاقة",
      role: "باحثة ومطوّرة",
      date: "يونيو – أكتوبر 2026",
      link: { label: "DOI 10.5281/zenodo.23168529", url: "https://doi.org/10.5281/zenodo.23168529" },
      bullets: [
        "طوّرتُ إطارًا بحثيًا قابلًا للتكرار باستخدام Python و Google Earth Engine لدراسة أثر التشجير الحضري على حرارة السطح واستهلاك طاقة التحلية، مع اتخاذ جدة دراسة حالة.",
        "نموذج XGBoost لحرارة سطح الأرض من صور Landsat 8 بدقة R² = 0.795 في تحقق متقاطع مكاني على 19,650 خلية، مقارنةً بالغابة العشوائية والتعزيز التدرّجي والانحدار الخطي.",
        "انخفاض قدره 1.18 °م لكل بكسل مُشجَّر خارج المناطق العمرانية، مع اختبارات للسيناريوهات البديلة والمتانة، ومؤشر NEGI وحساب للمياه والطاقة (قرابة 2.9 – 5.3 ميغاواط ساعة سنويًا من طاقة التحلية لكل درجة تبريد).",
      ],
    },
    {
      title: "آيكة: حاوية نفايات ذكية بالطاقة الشمسية وإنترنت الأشياء",
      role: "المخترعة وقائدة المشروع - طلب براءة اختراع رقم SA1020250299",
      date: "أكتوبر 2024 – مارس 2025",
      link: { label: "github.com/nelmkt/Smart-Bin-Aykah", url: "https://github.com/nelmkt/Smart-Bin-Aykah" },
      bullets: [
        "صممتُ حاوية ذكية منخفضة التكلفة وبنيتُها حتى النموذج الأولي: Raspberry Pi وحساس بالموجات فوق الصوتية لقياس الامتلاء وشاشة LCD ومؤشرات LED وتنقية للهواء وطاقة شمسية.",
        "مبنية على استبيان مجتمعي شارك فيه 222 شخصًا حول عادات التخلص من النفايات وتقبّل الحلول الذكية، وطُوّرت إلى فكرة مشروع تجاري بهوية مستقلة.",
        "فازت بجائزة الباحثين الشباب في COP16، ونشرت عنها صحيفة سعودي جازيت، وقُدّم لها طلب براءة اختراع برقم SA1020250299.",
      ],
    },
  ],

  publications: [
    { lead: "طلب براءة اختراع", text: "رقم SA1020250299، نظام آيكة الذكي لإدارة النفايات (المخترعة)", date: "2025" },
    { lead: "ورقة بحثية", text: "المؤتمر الثاني للاستدامة وجودة الحياة، جامعة الملك عبدالعزيز", date: "2026" },
    {
      lead: "إصدار برمجي",
      text: "إطار وهّاج، Zenodo\u200f، DOI 10.5281/zenodo.23168529",
      date: "2026",
      url: "https://doi.org/10.5281/zenodo.23168529",
    },
  ],

  awards: [
    {
      title: "أصغر باحثة سعودية معتمدة من الأمم المتحدة",
      role: "لقب التميّز في البحث العلمي في قطاع التقنية، أسبوع الأمم المتحدة للمصادر المفتوحة",
      date: "يونيو 2025",
      bullets: ["نلتُه في مقر الأمم المتحدة في نيويورك، الولايات المتحدة."],
    },
    {
      title: "الملتقى والمعرض السنوي الخامس والعشرون لأبحاث التخرج",
      role: "مشاركة في المعرض، مدارس دار الفكر",
      date: "2025",
      bullets: [
        "عرضتُ نموذجًا أوليًا للطاقة الخضراء المتجددة ونظّمتُ أركان البحث، وقدتُ التفاعل مع الزوار وقدّمتُ للضيوف والمختصين.",
      ],
    },
    {
      title: "مسابقة IEEE للأفكار الإبداعية (المركز الثالث)، المؤتمر الدولي الثاني والعشرون للتعلم والتقنية",
      role: "مقدّمة وقائدة فريق، جامعة عفت",
      date: "يناير 2025",
      bullets: [
        "حصدتُ المركز الثالث لأفضل ابتكار تقني، وقدّمتُ ورقتنا في معرض اندماج الإنسان والآلة (HMF) أمام لجنة من أساتذة التقنية والمبتكرين، وقدتُ فريقًا من خمسة أعضاء.",
      ],
    },
    {
      title: "جائزة الباحثين الشباب، COP16",
      role: "فائزة في فئة التقنيات الحديثة (اتفاقية الأمم المتحدة لمكافحة التصحر)",
      date: "ديسمبر 2024",
      bullets: [
        "الأصغر بين 209 باحثين وأساتذة من 36 دولة، وضمن الفائزين السبعة، ونلتُها في السادسة عشرة.",
        "تكريم وطني من وزارة البيئة والمياه والزراعة والمركز الوطني للأرصاد.",
      ],
    },
  ],

  moreAwards: [
    { lead: "جائزة دولية خاصة (تايلند)، SIIF 2026", text: "المجلس الوطني للبحوث في تايلند، عن وهّاج، ممثلةً المملكة العربية السعودية", date: "ديسمبر 2026" },
    { lead: "جائزة دولية خاصة (تايوان)، SIIF 2026", text: "عن وهّاج، ممثلةً المملكة العربية السعودية", date: "ديسمبر 2026" },
    { lead: "جائزة دولية خاصة (هونغ كونغ)، SIIF 2026", text: "جامعة هونغ كونغ المعمدانية، عن وهّاج، ممثلةً المملكة العربية السعودية، وأصغر مخترعة في وفد الجامعة", date: "ديسمبر 2026" },
    { lead: "الميدالية الذهبية لأفضل اختراع دولي، SIIF 2026", text: "المجلس الوطني للبحوث في تايلند، عن وهّاج", date: "ديسمبر 2026" },
    { lead: "الميدالية الخاصة للاختراع الثوري، SIIF 2026", text: "تايوان، عن وهّاج", date: "ديسمبر 2026" },
    { lead: "الميدالية البرونزية، i3EC 2026 (ماليزيا)", text: "ممثلةً جامعة الملك عبدالعزيز بآيكة، مع تكريم من MIICA", date: "نوفمبر 2026" },
    { lead: "متأهلة لنهائي الملصقات، المؤتمر السعودي للحوسبة عالية الأداء والذكاء الاصطناعي 2026", text: "كاوست: \u2066“When an Accurate Urban Heat Model Cannot Forecast Greening Effects in Jeddah”\u2069", date: "نوفمبر 2026" },
    { lead: "شهادة شكر وتقدير", text: "جامعة الملك عبدالعزيز، للمشاركة المتميزة في المسابقات المحلية والدولية", date: "سبتمبر 2026" },
    { lead: "شهادة التفوق الأكاديمي 2025–2026", text: "جامعة الملك عبدالعزيز", date: "يونيو 2026" },
    { lead: "أولمبياد الرياضيات الوطني", text: "المرحلة النهائية، ممثلةً للمنطقة الغربية؛ الأولمبياد الوطني للعلوم والرياضيات (NSMO) مع موهبة", date: "فبراير 2022" },
    { lead: "الفوز في عدة هاكاثونات محلية", text: "" },
  ],

  leadership: [
    { lead: "قائدة القسم التقني", text: "مجتمع طلاب واعد، جامعة الملك عبدالعزيز", date: "سبتمبر 2026 – الآن" },
    { lead: "منسّقة مشروع Talks X", text: "يوم الهندسة 2027، جامعة الملك عبدالعزيز", date: "سبتمبر 2026 – الآن" },
    { lead: "مختصة التنسيق والتصميم", text: "لجنة التخطيط ليوم الهندسة 2027", date: "أغسطس 2026 – الآن" },
    { lead: "مسؤولة الموقع الإلكتروني", text: "مجتمع البحث العلمي في فرع IEEE الطلابي بجامعة الملك عبدالعزيز (طالبات)، دورة 2027", date: "نوفمبر 2026 – الآن" },
    { lead: "عضوة في القسم التقني", text: "IEEE (دورة 2027)", date: "أكتوبر 2026 – الآن" },
    { lead: "نائبة قائد القسم التقني", text: "نادي البرمجة (دورة 2027)", date: "أكتوبر 2026 – الآن" },
    { lead: "نائبة قائد القسم التقني", text: "نادي سفراء مايكروسوفت للطلاب (LSAC)، جامعة الملك عبدالعزيز", date: "أكتوبر 2026 – الآن" },
    { lead: "عضوة في فريق تجربة المجتمع", text: "مجموعات مطوري Google، جامعة الملك عبدالعزيز", date: "أكتوبر 2026 – الآن" },
    { lead: "منظِّمة ومنسّقة فعاليات", text: "أولمبياد اللغة الإنجليزية (ELO)، جامعة الملك عبدالعزيز", date: "أكتوبر 2026" },
    { lead: "منسّقة", text: "اللقاء التعريفي والورشة السنوية لواعد 2027", date: "أغسطس – سبتمبر 2026" },
    { lead: "عضوة", text: "نادي البحث العلمي، جامعة الملك عبدالعزيز", date: "سبتمبر 2026 – الآن" },
    { lead: "عضوة", text: "نادي الرياضات الذهنية والإلكترونية، جامعة الملك عبدالعزيز", date: "أكتوبر 2025 – يونيو 2026" },
  ],

  events: [
    { lead: "مياهثون 2027", text: "الهيئة السعودية للمياه", date: "2027" },
    { lead: "المؤتمر الثاني للاستدامة وجودة الحياة", text: "جامعة الملك عبدالعزيز (ورقة بحثية)", date: "2026" },
    { lead: "هاكاثون الحريق", text: "وزارة البيئة والمياه والزراعة", date: "ديسمبر 2025" },
    { lead: "بطولة أرامكو للاستشارات", text: "مشاركة", date: "ديسمبر 2025" },
    { lead: "الملتقى العلمي الثاني", text: "جامعة الملك عبدالعزيز", date: "نوفمبر 2025" },
  ],

  submissions: [
    { lead: "تحدي الاستدامة العالمي 2026–27 (كلية دور للاستدامة بجامعة ستانفورد وجامعات شريكة)", text: "تم التقديم (الفريق 1330)", date: "أكتوبر 2026" },
    { lead: "تخصص الذكاء الاصطناعي في أكاديمية كاوست 2026/27", text: "تم التقديم، قيد المراجعة", date: "أكتوبر 2026" },
    { lead: "المؤتمر الدولي الثاني الإلكتروني للبيئات (IOCE 2027)، MDPI", text: "تم تقديم الملخص (Sciforum-215772)", date: "أكتوبر 2026" },
    { lead: "مسابقة WAW العالمية للاستدامة 2026", text: "تم إرسال ورقة وهّاج البحثية", date: "أكتوبر 2026" },
    { lead: "جائزة ويلكس لابتكار المناخ 2027، مركز ويلكس لعلوم وسياسات المناخ بجامعة يوتا", text: "تم التقديم", date: "أكتوبر 2026" },
    { lead: "المعرض الدولي الكبير للاختراع والابتكار والتصميم (IGIIDeation 2027)، الجامعة الإسلامية العالمية بماليزيا", text: "تم تقديم الملخص والورقة", date: "أكتوبر 2026" },
  ],

  skills: [
    { lead: "البرمجة", text: "Python\u200f، TypeScript\u200f، JavaScript\u200f، Rust\u200f، Ruby\u200f، ومعرفة عملية بـ SQL و C++\u200e و C#\u200e و Java" },
    {
      lead: "تعلّم الآلة والذكاء الاصطناعي",
      text: "PyTorch\u200f، XGBoost\u200f، scikit-learn\u200f، pandas\u200f، NumPy\u200f، Matplotlib\u200f؛ هندسة الخصائص، وتدريب النماذج ومقارنتها، والذكاء الاصطناعي القابل للتفسير، والتحقق المتقاطع، واختبارات السيناريوهات البديلة، والمسارات القابلة للتكرار، و MLOps (سجل النماذج ومراقبة انحراف البيانات)",
    },
    { lead: "الويب والأدوات", text: "React\u200f، Next.js\u200f، Tailwind CSS\u200f، HTML/CSS\u200f، Node.js\u200f، واجهات REST عبر FastAPI\u200f، WebSockets\u200f، Pydantic\u200f، SQLite\u200f، Pyodide\u200f؛ Git\u200f، Docker\u200f، GitHub Actions\u200f، GitHub Pages\u200f، pytest\u200f، MATLAB" },
    {
      lead: "العتاد وإنترنت الأشياء",
      text: "Raspberry Pi\u200f، والأنظمة المدمجة وحساسات الموجات فوق الصوتية وواجهات LCD/LED والطاقة الشمسية ونمذجة إنترنت الأشياء",
    },
    {
      lead: "القيادة والتواصل",
      text: "قيادة اللجان، وتنسيق الفعاليات، وقيادة الفرق، والعروض العلمية أمام لجان الخبراء، والتنسيق والتصميم البصري",
    },
    { lead: "اللغات", text: "العربية (اللغة الأم)، والإنجليزية (بطلاقة)" },
    { lead: "الاهتمامات", text: "التصميم والرسم" },
  ],
};

export const cvs = { en: cv, ar: cvAr } as const;

export const cvLabels = {
  en: {
    profile: "Profile",
    researchInterests: "Research interests",
    education: "Education",
    research: "Research Experience & Selected Projects",
    publications: "Research Outputs & Patent Application",
    awards: "Awards & Honors",
    leadership: "Leadership & Extracurricular Activities",
    events: "Conferences, Competitions & Events",
    submissions: "Submissions & Applications",
    skills: "Skills",
    back: "Back to nelmkt.com",
    download: "Download PDF",
    other: "العربية",
    sep: ", ",
  },
  ar: {
    profile: "نبذة",
    researchInterests: "الاهتمامات البحثية",
    education: "التعليم",
    research: "الخبرة البحثية ومشاريع مختارة",
    publications: "المخرجات البحثية وطلب براءة الاختراع",
    awards: "الجوائز والتكريم",
    leadership: "القيادة والأنشطة اللاصفية",
    events: "المؤتمرات والمسابقات والفعاليات",
    submissions: "المشاركات والطلبات المقدّمة",
    skills: "المهارات",
    back: "العودة إلى nelmkt.com",
    download: "تحميل PDF",
    other: "English",
    sep: "، ",
  },
} as const;
