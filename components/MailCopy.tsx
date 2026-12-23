"use client";

import { useEffect, useRef, useState } from "react";

type Menu = { address: string; subject: string; href: string; left: number; top?: number; bottom?: number };
const W = 232;
const H = 236;

// a computer with no mail app does nothing on an email link, so there the link opens a small menu with ways to write
// that always work. phones open their own mail app, so they only get the address copied as well
export default function MailCopy() {
  const [note, setNote] = useState("");
  const [menu, setMenu] = useState<Menu | null>(null);
  const [ar, setAr] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const from = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function copy(address: string) {
    const show = (copied: boolean) => {
      const arabic = document.documentElement.lang === "ar";
      setNote(copied ? (arabic ? `نُسخ البريد: ${address}` : `Email copied: ${address}`) : address);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setNote(""), 5000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(address).then(() => show(true), () => show(false));
    else show(false);
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="mailto:"]');
      if (!link || link.closest(".mail-menu") || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute("href")!;
      const [to, query] = href.slice(7).split("?");
      const address = decodeURIComponent(to);
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return copy(address);
      e.preventDefault();
      const r = link.getBoundingClientRect();
      const below = r.bottom + 8;
      const fits = below + H < window.innerHeight - 8;
      from.current = link;
      setAr(document.documentElement.lang === "ar");
      setMenu({
        address,
        subject: new URLSearchParams(query).get("subject") || "",
        href,
        left: Math.max(12, Math.min(r.left + r.width / 2 - W / 2, document.documentElement.clientWidth - W - 12)),
        ...(fits ? { top: below } : { bottom: Math.max(12, Math.min(window.innerHeight - r.top + 8, window.innerHeight - H - 12)) }),
      });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const y = window.scrollY;
    const close = () => setMenu(null);
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && close();
    const onScroll = () => Math.abs(window.scrollY - y) > 60 && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      from.current?.focus();
    };
    box.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", close);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const to = menu ? encodeURIComponent(menu.address) : "";
  const subject = menu ? encodeURIComponent(menu.subject) : "";
  const close = () => {
    setMenu(null);
    from.current?.focus({ preventScroll: true });
  };

  return (
    <>
      {menu && (
        <div ref={box} className="mail-menu" role="dialog" aria-label={ar ? "طرق المراسلة" : "Ways to write"} dir={ar ? "rtl" : "ltr"} style={{ left: menu.left, top: menu.top, bottom: menu.bottom, width: W }}>
          <p>
            <bdi dir="ltr">{menu.address}</bdi>
          </p>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`} target="_blank" rel="noopener noreferrer" onClick={close}>
            {ar ? "الكتابة في Gmail" : "Write in Gmail"}
          </a>
          <a href={`https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${subject}`} target="_blank" rel="noopener noreferrer" onClick={close}>
            {ar ? "الكتابة في Outlook" : "Write in Outlook"}
          </a>
          <a href={menu.href} onClick={close}>
            {ar ? "فتح تطبيق البريد" : "Open my mail app"}
          </a>
          <button
            type="button"
            onClick={() => {
              copy(menu.address);
              close();
            }}
          >
            {ar ? "نسخ العنوان" : "Copy the address"}
          </button>
        </div>
      )}
      <div className={note ? "mail-note is-on" : "mail-note"} role="status">
        <bdi>{note}</bdi>
      </div>
    </>
  );
}
