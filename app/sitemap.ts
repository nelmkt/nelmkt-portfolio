import type { MetadataRoute } from "next";
import { proofs, quests } from "../components/data";

export const dynamic = "force-static";

// the pictures google may show for my name: the photo, the awards, the certificates and the projects
const pictures = [
  "/photo.jpg",
  ...Object.values(proofs).filter((p) => p.page).flatMap((p) => p.pictures.map((x) => x.src)),
  ...quests.map((q) => q.image),
  "/portrait.jpg",
  "/nelly-almaktoum-awards-pixel.png",
].map((src) => `https://nelmkt.com${src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://nelmkt.com/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      images: pictures,
      alternates: { languages: { en: "https://nelmkt.com/", ar: "https://nelmkt.com/ar/" } },
    },
    {
      url: "https://nelmkt.com/ar/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: pictures,
      alternates: { languages: { en: "https://nelmkt.com/", ar: "https://nelmkt.com/ar/" } },
    },
    { url: "https://nelmkt.com/cv/", lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: "https://nelmkt.com/cv/ar/", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
