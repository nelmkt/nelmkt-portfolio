import type { MetadataRoute } from "next";
import { photos } from "../components/photos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://nelmkt.com/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://nelmkt.com/nelly-almaktoum-siif-2026-awards.jpg", "https://nelmkt.com/photo.jpg"],
      alternates: { languages: { en: "https://nelmkt.com/", ar: "https://nelmkt.com/ar/" } },
    },
    {
      url: "https://nelmkt.com/ar/",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://nelmkt.com/nelly-almaktoum-siif-2026-awards.jpg", "https://nelmkt.com/photo.jpg"],
      alternates: { languages: { en: "https://nelmkt.com/", ar: "https://nelmkt.com/ar/" } },
    },
    ...["/photos/", "/photos/ar/"].map((path) => ({
      url: `https://nelmkt.com${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: photos.map((p) => `https://nelmkt.com${p.src}`),
      alternates: { languages: { en: "https://nelmkt.com/photos/", ar: "https://nelmkt.com/photos/ar/" } },
    })),
    { url: "https://nelmkt.com/cv/", lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: "https://nelmkt.com/cv/ar/", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
