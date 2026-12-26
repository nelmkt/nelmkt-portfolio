"use client";

import { useEffect, useRef } from "react";
import { type Picture, proofs } from "./data";
import { useT } from "./lang";

const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);
const shape = (x: Picture) => x.size[0] / x.size[1];

// the picture behind a "View proof" link, on top of the page
export default function Proof({ id, onClose }: { id: string | null; onClose: () => void }) {
  const t = useT();
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (id) box.current?.showModal();
  }, [id]);

  return (
    <dialog ref={box} className="proof" aria-label={id ? t(proofs[id].title) : undefined} onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}>
      {Object.entries(proofs)
        .filter(([k, p]) => p.page || k === id)
        .map(([k, p]) => (
          <figure
            key={k}
            hidden={k !== id}
            style={{ "--w": `${sum(p.pictures.map((x) => x.size[0]))}px`, "--r": sum(p.pictures.map(shape)).toFixed(3) } as React.CSSProperties}
          >
            <figcaption>{t(p.title)}</figcaption>
            {p.pictures.map((x) => (
              <a key={x.src} href={x.src} style={{ flexGrow: shape(x) * 10 }} target="_blank" rel="noopener noreferrer">
                <img src={x.src} alt={t(x.alt)} width={x.size[0]} height={x.size[1]} loading={k === id ? "eager" : "lazy"} />
              </a>
            ))}
            {p.link && (
              <a className="proof-link" href={p.link.url} target="_blank" rel="noopener noreferrer">
                {t(p.link.label)}
              </a>
            )}
          </figure>
        ))}
      <button type="button" onClick={() => box.current?.close()}>
        {t("Close")}
      </button>
    </dialog>
  );
}
