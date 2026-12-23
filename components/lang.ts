"use client";

import { createContext, useContext } from "react";
import { AR } from "./ar";

export type Lang = "en" | "ar";

export const LANG_KEY = "nelmkt-lang";

export const LangContext = createContext<Lang>("en");

export function translate(lang: Lang, s: string) {
  if (lang === "ar") return AR[s] ?? s;
  return s;
}

export function useT() {
  const lang = useContext(LangContext);
  return (s: string) => translate(lang, s);
}

export const TITLE_EN = "Nelly Almaktoum (نيللي المكتوم) | AI/ML Researcher & Engineer";
export const TITLE_AR = "نيللي المكتوم (Nelly Almaktoum) | باحثة في الذكاء الاصطناعي وتعلّم الآلة";

export function applyLang(lang: Lang) {
  const d = document.documentElement;
  d.lang = lang;
  d.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar" ? TITLE_AR : TITLE_EN;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
}
