"use client";

import { LANGUAGES, type Language, type Said } from "@api/contract";
import i18next, { type TFunction } from "i18next";
import { initReactI18next } from "react-i18next";
import { create } from "zustand";

import en from "@/locales/en.json";

const STORAGE = "cekica:language";

/** Le texte français sert de clé : il n'a pas besoin de fichier, et rien ne manque jamais. */
void i18next.use(initReactI18next).init({
  // Le même que le serveur, sinon la page prérendue ne correspondrait pas.
  lng: "fr",
  fallbackLng: false,
  resources: { en: { translation: en } },
  // Les clés sont des phrases, avec des points et des deux-points.
  keySeparator: false,
  nsSeparator: false,
  returnEmptyString: false,
  // React protège déjà ce qu'il affiche.
  interpolation: { escapeValue: false },
});

const isLanguage = (value: unknown): value is Language =>
  (LANGUAGES as readonly unknown[]).includes(value);

export const useLanguage = create<{ language: Language }>()(() => ({
  language: "fr",
}));

function show(language: Language): void {
  void i18next.changeLanguage(language);
  document.documentElement.lang = language;
  useLanguage.setState({ language });
}

/** Celle choisie ici, ou celle du navigateur. À appeler une fois la page affichée. */
export function openLanguage(): void {
  const saved = localStorage.getItem(STORAGE);
  show(
    isLanguage(saved)
      ? saved
      : navigator.language.startsWith("fr")
        ? "fr"
        : "en",
  );
}

export function chooseLanguage(language: Language): void {
  localStorage.setItem(STORAGE, language);
  show(language);
}

/** Une phrase du serveur. Ses mots aussi se traduisent, comme le nom d'une équipe. */
export const tell = (t: TFunction, { text, values = {} }: Said): string =>
  t(
    text,
    Object.fromEntries(
      Object.entries(values).map(([name, value]) => [
        name,
        typeof value === "string" ? t(value) : value,
      ]),
    ),
  );
