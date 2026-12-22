"use client";

import { useEffect, useState } from "react";

// email links do nothing on a computer with no mail app, so also copy the address and say so
export default function MailCopy() {
  const [note, setNote] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="mailto:"]');
      if (!link) return;
      const address = decodeURIComponent(link.getAttribute("href")!.slice(7).split("?")[0]);
      const ar = document.documentElement.lang === "ar";
      const show = (copied: boolean) => {
        setNote(copied ? (ar ? `نُسخ البريد: ${address}` : `Email copied: ${address}`) : address);
        clearTimeout(timer);
        timer = setTimeout(() => setNote(""), 5000);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(address).then(() => show(true), () => show(false));
      else show(false);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={note ? "mail-note is-on" : "mail-note"} role="status">
      <bdi>{note}</bdi>
    </div>
  );
}
