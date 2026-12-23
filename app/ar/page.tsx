import type { Metadata } from "next";
import Portfolio from "../../components/Portfolio";
import { share } from "../../components/share";

const description =
  "نيللي المكتوم هي أصغر باحثة سعودية معتمدة من الأمم المتحدة، وهو لقب نالته لتميّزها في البحث العلمي في قطاع التقنية خلال أسبوع الأمم المتحدة للمصادر المفتوحة في نيويورك، يونيو 2025. باحثة في تعلّم الآلة ومخترعة في جامعة الملك عبدالعزيز، وحائزة جائزة الباحثين الشباب في COP16 وثلاث جوائز دولية وميداليتين في معرض سيؤول الدولي للاختراعات 2026.";

export const metadata: Metadata = {
  title: "نيللي المكتوم | Nelly Almaktoum",
  description,
  alternates: { canonical: "/ar/", languages: { en: "/", ar: "/ar/", "x-default": "/" } },
  ...share("نيللي المكتوم", description, "/ar/", "ar_SA"),
};

export default function ArabicHome() {
  return <Portfolio home="ar" />;
}
