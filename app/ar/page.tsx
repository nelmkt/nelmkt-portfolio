import type { Metadata } from "next";
import Portfolio from "../../components/Portfolio";
import { share } from "../../components/share";

const description =
  "نيللي المكتوم باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء في جامعة الملك عبدالعزيز، وأصغر باحثة سعودية معتمدة من الأمم المتحدة. مشاريعها وهّاج ومَعين وحاوية آيكة الذكية الحاصلة على براءة اختراع، ولها 18 جائزة وتكريمًا.";

export const metadata: Metadata = {
  title: "نيللي المكتوم (Nelly Almaktoum) | باحثة في الذكاء الاصطناعي وتعلّم الآلة",
  description,
  alternates: { canonical: "/ar/", languages: { en: "/", ar: "/ar/", "x-default": "/" } },
  ...share("نيللي المكتوم", description, "/ar/", "ar_SA"),
};

export default function ArabicHome() {
  return <Portfolio home="ar" />;
}
