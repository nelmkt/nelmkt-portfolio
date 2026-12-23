export type PhotoText = { title: string; text: string; alt: string };
export type Photo = { src: string; w: number; h: number; en: PhotoText; ar: PhotoText };

const dir = "/photos/nelly-almaktoum-";

// one row per line of the page, pictures in a row share the same height
export const photoRows: Photo[][] = [
  [
    {
      src: `${dir}youngest-un-certified-saudi-researcher.jpg`,
      w: 640,
      h: 640,
      en: {
        title: "Nelly Almaktoum",
        text: "AI/ML and green tech researcher and engineer at King Abdulaziz University.",
        alt: "Portrait of Nelly Almaktoum (نيللي المكتوم), the youngest UN-certified Saudi researcher",
      },
      ar: {
        title: "نيللي المكتوم",
        text: "باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء في جامعة الملك عبدالعزيز.",
        alt: "صورة شخصية لنيللي المكتوم، أصغر باحثة سعودية معتمدة من الأمم المتحدة",
      },
    },
    {
      src: "/nelly-almaktoum-siif-2026-awards.jpg",
      w: 1238,
      h: 774,
      en: {
        title: "Awards from Seoul",
        text: "Wahaj’s three special awards and two medals, Seoul International Invention Fair, December 2026.",
        alt: "Nelly Almaktoum (نيللي المكتوم) holding Wahaj’s medals and award certificates at the Seoul International Invention Fair 2026",
      },
      ar: {
        title: "جوائز سيؤول",
        text: "جوائز وهّاج الدولية الثلاث وميداليتاه، معرض سيؤول الدولي للاختراعات، ديسمبر 2026.",
        alt: "نيللي المكتوم تحمل ميداليتَي وهّاج وشهادات جوائزه في معرض سيؤول الدولي للاختراعات 2026",
      },
    },
  ],
  [
    {
      src: `${dir}wahaj-stand-siif-2026.jpg`,
      w: 1400,
      h: 1501,
      en: {
        title: "The Wahaj stand",
        text: "Saudi dates, Korean leaflets and a touch screen about the summer heat in Seoul.",
        alt: "Nelly Almaktoum’s Wahaj stand at the Seoul International Invention Fair 2026, under the Saudi Arabia banner",
      },
      ar: {
        title: "ركن وهّاج",
        text: "تمور سعودية ومطويات بالكورية وشاشة لمس عن حر الصيف في سيؤول.",
        alt: "ركن وهّاج لنيللي المكتوم في معرض سيؤول الدولي للاختراعات 2026 تحت راية المملكة العربية السعودية",
      },
    },
    {
      src: `${dir}wahaj-greening-chart.png`,
      w: 1400,
      h: 885,
      en: {
        title: "What greening does to the heat",
        text: "Satellite measurements from Jeddah: the more of a square turned green, the more its surface cooled.",
        alt: "Chart from Nelly Almaktoum’s Wahaj research showing the ground in Jeddah cooling as more of it turns green",
      },
      ar: {
        title: "أثر التشجير في الحرارة",
        text: "قياسات الأقمار الصناعية في جدة: كلما زادت الخضرة في المربع برد سطحه أكثر.",
        alt: "رسم بياني من بحث وهّاج لنيللي المكتوم يبيّن انخفاض حرارة سطح الأرض في جدة مع زيادة الخضرة",
      },
    },
  ],
  [
    {
      src: `${dir}building-aykah.jpg`,
      w: 1956,
      h: 640,
      en: {
        title: "Building Aykah",
        text: "The first sketch, the solar panel, and the sensor and lights on a breadboard.",
        alt: "Nelly Almaktoum’s first sketch of the Aykah smart bin, its solar panel, and the sensor and lights on a breadboard",
      },
      ar: {
        title: "بناء آيكة",
        text: "أول رسم، واللوح الشمسي، والحساس والأضواء على لوحة التجارب.",
        alt: "أول رسم لحاوية آيكة الذكية بيد نيللي المكتوم، واللوح الشمسي، والحساس والأضواء على لوحة التجارب",
      },
    },
  ],
  [
    {
      src: `${dir}aykah-smart-bin.jpg`,
      w: 1280,
      h: 720,
      en: {
        title: "Aykah, finished",
        text: "The patented smart bin that won the UNCCD Young Researchers Award at COP16.",
        alt: "Aykah, the patented smart bin invented by Nelly Almaktoum",
      },
      ar: {
        title: "آيكة بعد اكتمالها",
        text: "الحاوية الذكية الحاصلة على براءة اختراع وجائزة الباحثين الشباب في COP16.",
        alt: "حاوية آيكة الذكية من اختراع نيللي المكتوم",
      },
    },
    {
      src: `${dir}i3ec-2026-bronze-certificate.jpg`,
      w: 1073,
      h: 984,
      en: {
        title: "Bronze in Malaysia",
        text: "Aykah’s certificate from i3EC 2026.",
        alt: "Nelly Almaktoum’s bronze certificate for the Aykah smart bin from i3EC 2026 in Malaysia",
      },
      ar: {
        title: "البرونزية من ماليزيا",
        text: "شهادة آيكة من مسابقة i3EC 2026.",
        alt: "الشهادة البرونزية لنيللي المكتوم عن حاوية آيكة الذكية من i3EC 2026 في ماليزيا",
      },
    },
  ],
  [
    {
      src: `${dir}olympiad-and-ieee-certificates.jpg`,
      w: 1465,
      h: 520,
      en: {
        title: "Olympiad and IEEE",
        text: "The mathematics olympiad in 2022, and third place at the IEEE Ideation Competition in January 2025.",
        alt: "Nelly Almaktoum’s certificates from the 2022 mathematics olympiad and the IEEE Ideation Competition at Effat University",
      },
      ar: {
        title: "الأولمبياد وIEEE",
        text: "أولمبياد الرياضيات 2022، والمركز الثالث في مسابقة IEEE للأفكار الإبداعية في يناير 2025.",
        alt: "شهادتا نيللي المكتوم من أولمبياد الرياضيات 2022 ومسابقة IEEE للأفكار الإبداعية في جامعة عفت",
      },
    },
  ],
  [
    {
      src: `${dir}start-anyway.png`,
      w: 1500,
      h: 844,
      en: {
        title: "Start anyway",
        text: "My pixel character, in the style of this site.",
        alt: "Pixel art of Nelly Almaktoum’s game character next to the words: Ready? No. Start anyway.",
      },
      ar: {
        title: "ابدأ على أي حال",
        text: "شخصيتي بأسلوب البكسل، كما في هذا الموقع.",
        alt: "رسم بكسل لشخصية نيللي المكتوم في اللعبة بجانب عبارة: Ready? No. Start anyway.",
      },
    },
    {
      src: `${dir}un-title-card.png`,
      w: 1684,
      h: 1190,
      en: {
        title: "The UN title",
        text: "A card I made for the title. It isn’t a document from the United Nations.",
        alt: "Title card made by Nelly Almaktoum: youngest UN-certified Saudi researcher, UN Open Source Week, New York, June 2025",
      },
      ar: {
        title: "اللقب الأممي",
        text: "بطاقة أعددتُها بنفسي عن اللقب، وليست وثيقة من الأمم المتحدة.",
        alt: "بطاقة من إعداد نيللي المكتوم: أصغر باحثة سعودية معتمدة من الأمم المتحدة، أسبوع الأمم المتحدة للمصادر المفتوحة، نيويورك، يونيو 2025",
      },
    },
  ],
];

export const photos = photoRows.flat();
