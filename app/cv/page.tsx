import type { Metadata } from "next";
import CvDocument from "../../components/CvDocument";

export const metadata: Metadata = {
  title: "CV - Nelly Almaktoum",
  description: "The CV of Nelly Almaktoum, the youngest Saudi UN researcher: ML researcher and inventor at King Abdulaziz University, UNCCD COP16 Young Researchers Award, three international awards and two medals at SIIF 2026.",
  alternates: { canonical: "/cv/", languages: { en: "/cv/", ar: "/cv/ar/" } },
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
