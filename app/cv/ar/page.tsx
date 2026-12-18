import type { Metadata } from "next";
import CvDocument from "../../../components/CvDocument";

export const metadata: Metadata = {
  title: "السيرة الذاتية - نيللي المكتوم",
  description: "السيرة الذاتية لنيللي المكتوم، أصغر باحثة سعودية معتمدة من الأمم المتحدة: باحثة في تعلّم الآلة ومخترعة في جامعة الملك عبدالعزيز، حائزة جائزة الباحثين الشباب في مؤتمر COP16 وثلاث جوائز دولية وميداليتين في معرض سيؤول الدولي للاختراعات 2026.",
  alternates: { canonical: "/cv/ar/", languages: { en: "/cv/", ar: "/cv/ar/" } },
};

export default function CvPageAr() {
  return <CvDocument lang="ar" />;
}
