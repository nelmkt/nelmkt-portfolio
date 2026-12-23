"use client";

import { useState } from "react";
import { useT } from "./lang";

// the secret words need a keyboard, so phones get a little box for them
export default function CheatBox() {
  const t = useT();
  const [code, setCode] = useState("");
  return (
    <form
      className="cheat-box"
      onSubmit={(e) => {
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
        // wait for the phone keyboard to slide away first
        setTimeout(() => window.dispatchEvent(new CustomEvent("nelmkt-cheat", { detail: code })), 350);
        setCode("");
      }}
    >
      <label htmlFor="cheat">{t("CHEAT CODE")}</label>
      <input
        id="cheat"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={t("a game, an anime…")}
        maxLength={24}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="go"
      />
      <button type="submit">{t("ENTER")}</button>
    </form>
  );
}
