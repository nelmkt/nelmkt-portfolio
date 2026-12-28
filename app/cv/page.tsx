import type { Metadata } from "next";
import CvDocument from "../../components/CvDocument";
import { share } from "../../components/share";

const title = "Nelly Almaktoum | CV";
const description =
  "The CV of Nelly Almaktoum, AI/ML and green tech researcher and engineer at King Abdulaziz University. Title of Youngest UN-Certified Saudi Researcher from UN Open Source Week 2025 in New York, UNCCD COP16 Young Researchers Award, three awards and two medals at SIIF 2026.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv/", languages: { en: "/cv/", ar: "/cv/ar/" } },
  ...share(title, description, "/cv/"),
};

const toArabic = `try{if(localStorage.getItem("nelmkt-lang")==="ar")location.replace("/cv/ar/")}catch(e){}`;

export default function CvPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: toArabic }} />
      <CvDocument lang="en" />
    </>
  );
}
