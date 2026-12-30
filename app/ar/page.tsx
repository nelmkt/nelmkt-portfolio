import type { Metadata } from "next";
import Portfolio from "../../components/Portfolio";
import { share } from "../../components/share";

const description =
  "نالت نيللي المكتوم لقب أصغر باحثة سعودية معتمدة من الأمم المتحدة في أسبوع الأمم المتحدة للمصادر المفتوحة بمقر الأمم المتحدة في نيويورك في يونيو 2025. باحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء في جامعة الملك عبدالعزيز، ومشاريعها وهّاج ومَعين وحاوية آيكة الذكية (طلب براءة اختراع رقم SA1020250299).";

export const metadata: Metadata = {
  title: "نيللي المكتوم (Nelly Almaktoum) | باحثة في الذكاء الاصطناعي وتعلّم الآلة",
  description,
  alternates: { canonical: "/ar/", languages: { en: "/", ar: "/ar/", "x-default": "/" } },
  ...share("نيللي المكتوم", description, "/ar/", "ar_SA"),
};

export default function ArabicHome() {
  return <Portfolio home="ar" />;
}
