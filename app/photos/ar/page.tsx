import type { Metadata } from "next";
import PhotosDocument from "../../../components/PhotosDocument";
import { share } from "../../../components/share";

const title = "صور نيللي المكتوم | أصغر باحثة سعودية معتمدة من الأمم المتحدة";
const description =
  "صور نيللي المكتوم (Nelly Almaktoum)، أصغر باحثة سعودية معتمدة من الأمم المتحدة وباحثة في الذكاء الاصطناعي وتعلّم الآلة والتقنيات الخضراء: جوائز وهّاج في سيؤول، وحاوية آيكة الذكية، والشهادات.";
const shared = share(title, description, "/photos/ar/", "ar_SA");
const image = { url: "/nelly-almaktoum-siif-2026-awards.jpg", width: 1238, height: 774, alt: title };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/photos/ar/", languages: { en: "/photos/", ar: "/photos/ar/" } },
  openGraph: { ...shared.openGraph, images: [image] },
  twitter: { ...shared.twitter, images: [image.url] },
};

export default function PhotosPageAr() {
  return <PhotosDocument lang="ar" />;
}
