// link preview of one page, so a shared link never shows the home page's text
export const share = (title: string, description: string, path: string, locale = "en_US") => ({
  openGraph: {
    title,
    description,
    url: `https://nelmkt.com${path}`,
    siteName: "Nelly Almaktoum",
    locale,
    type: "website" as const,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Nelly Almaktoum - نيللي المكتوم" }],
  },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/og.png"] },
});
