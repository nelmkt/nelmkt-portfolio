import type { Metadata } from "next";
import CvDocument from "../../../components/CvDocument";
import { share } from "../../../components/share";

const title = "نيللي المكتوم | السيرة الذاتية";
const description =
  "السيرة الذاتية لنيللي المكتوم، باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء في جامعة الملك عبدالعزيز. نالت لقب أصغر باحثة سعودية معتمدة من الأمم المتحدة في أسبوع الأمم المتحدة للمصادر المفتوحة 2025 في نيويورك، وجائزة الباحثين الشباب في مؤتمر COP16، وثلاث جوائز دولية وميداليتين في معرض سيؤول الدولي للاختراعات 2026.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv/ar/", languages: { en: "/cv/", ar: "/cv/ar/" } },
  ...share(title, description, "/cv/ar/", "ar_SA"),
};

export default function CvPageAr() {
  return <CvDocument lang="ar" />;
}
