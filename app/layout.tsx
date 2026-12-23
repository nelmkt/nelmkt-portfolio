import MailCopy from "@/components/MailCopy";
import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Noto_Kufi_Arabic } from "next/font/google";
import localFont from "next/font/local";
import { modeBootScript } from "../components/mode";
import PersonSchema from "../components/PersonSchema";
import "./pixel-icons.css";
import "./globals.css";

const pixel = localFont({
  src: "./fonts/PixelifySans-Variable.woff2",
  weight: "400 700",
  variable: "--font-pixel",
  declarations: [{ prop: "size-adjust", value: "145%" }],
});
const banner = localFont({ src: "./fonts/Jersey15-Regular.woff2", variable: "--font-banner" });
const digits = localFont({
  src: "./fonts/Jersey15-Regular.woff2",
  variable: "--font-digits",
  preload: false,
  declarations: [
    { prop: "unicode-range", value: "U+0030-0039, U+002F, U+002B" },
    { prop: "size-adjust", value: "175%" },
  ],
});
const body = Chakra_Petch({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-body" });
const pro = localFont({ src: "./fonts/IBMPlexSans-Variable.woff2", weight: "100 700", variable: "--font-pro", preload: false });
const proHeading = localFont({
  src: "./fonts/IBMPlexSans-Variable.woff2",
  weight: "100 700",
  variable: "--font-pro-heading",
  preload: false,
  declarations: [{ prop: "size-adjust", value: "150%" }],
});
const arabic = Noto_Kufi_Arabic({ weight: ["400", "500", "700"], subsets: ["arabic"], variable: "--font-ar" });
const arabicHeading = localFont({
  src: "./fonts/NotoKufiArabic-Variable.woff2",
  weight: "100 900",
  variable: "--font-ar-head",
  preload: false,
  declarations: [{ prop: "size-adjust", value: "140%" }],
});

export const metadata: Metadata = {
  title: "Nelly Almaktoum (نيللي المكتوم) | AI/ML Researcher & Engineer",
  description:
    "Nelly Almaktoum (نيللي المكتوم), the youngest United Nations-certified Saudi researcher, is an AI/ML and green tech researcher and engineer at King Abdulaziz University. Projects: Wahaj, Maeen and Aykah, a patented smart bin, with 18 awards and honors.",
  metadataBase: new URL("https://nelmkt.com"),
  alternates: { canonical: "/" },
  verification: { google: "0otI6-kde7ILOqKUtlE-i820y1zF7wYaeaEFJMN8U8I" },
  // lets google show the photos at full size
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  authors: [{ name: "Nelly Almaktoum", url: "https://nelmkt.com" }],
  keywords: ["Nelly Almaktoum", "نيللي المكتوم", "nelmkt", "youngest UN-certified Saudi researcher", "youngest United Nations-certified Saudi researcher", "أصغر باحثة سعودية معتمدة من الأمم المتحدة", "excellence in research technology sector", "UNCCD COP16 Young Researchers Award", "SIIF 2026", "Aykah", "Wahaj", "King Abdulaziz University", "AI/ML researcher", "machine learning engineer", "green tech", "green technology", "machine learning", "artificial intelligence", "React", "Next.js", "high-performance computing", "HPC", "Saudi researcher", "باحثة سعودية", "التقنيات الخضراء", "جائزة الباحثين الشباب", "الميدالية الذهبية لأفضل اختراع دولي", "معرض سيول الدولي للاختراعات", "وهّاج", "آيكة", "مَعين", "Maeen", "جامعة الملك عبدالعزيز"],
  openGraph: {
    title: "Nelly Almaktoum",
    description: "AI/ML and green tech researcher and engineer at King Abdulaziz University, and the youngest UN-certified Saudi researcher. 18 awards and honors, including the UNCCD COP16 Young Researchers Award at 16, three awards and two medals at SIIF 2026. Press start.",
    url: "https://nelmkt.com",
    siteName: "Nelly Almaktoum",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Nelly Almaktoum - نيللي المكتوم, a retro arcade portfolio at nelmkt.com",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nelly Almaktoum",
    description: "AI/ML and green tech researcher and engineer at King Abdulaziz University, and the youngest UN-certified Saudi researcher. 18 awards and honors, including the UNCCD COP16 Young Researchers Award at 16, three awards and two medals at SIIF 2026. Press start.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f56f9f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${banner.variable} ${digits.variable} ${body.variable} ${pro.variable} ${proHeading.variable} ${arabic.variable} ${arabicHeading.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeBootScript }} />
      </head>
      <body>
        <PersonSchema />
        {children}
        <MailCopy />
      </body>
    </html>
  );
}
