import type { Metadata } from "next";
import PhotosDocument from "../../components/PhotosDocument";
import { share } from "../../components/share";

const title = "Nelly Almaktoum Photos | Youngest UN-Certified Saudi Researcher";
const description =
  "Photos of Nelly Almaktoum (نيللي المكتوم), the youngest UN-certified Saudi researcher and an AI/ML and green tech researcher and engineer: Wahaj’s awards in Seoul, the Aykah smart bin and the certificates.";
const shared = share(title, description, "/photos/");
const image = { url: "/nelly-almaktoum-siif-2026-awards.jpg", width: 1238, height: 774, alt: title };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/photos/", languages: { en: "/photos/", ar: "/photos/ar/" } },
  openGraph: { ...shared.openGraph, images: [image] },
  twitter: { ...shared.twitter, images: [image.url] },
};

export default function PhotosPage() {
  return <PhotosDocument lang="en" />;
}
