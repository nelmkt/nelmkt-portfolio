// next writes lang="en" on every exported page, the arabic ones need their own
import { readFileSync, writeFileSync } from "node:fs";

for (const [file, tag] of [["out/ar/index.html", '<html lang="ar" dir="rtl"'], ["out/cv/ar/index.html", '<html lang="ar"'], ["out/photos/ar/index.html", '<html lang="ar"']]) {
  const html = readFileSync(file, "utf8");
  if (!html.includes('<html lang="en"')) throw new Error(`no html tag to change in ${file}`);
  writeFileSync(file, html.replace('<html lang="en"', tag));
}
