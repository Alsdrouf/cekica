"use client";

import { useEffect } from "react";

import { openLanguage } from "@/lib/i18n";

/**
 * La page arrive en français, puis passe à la langue de ce navigateur. À mettre à côté de la
 * page et pas dans le layout : React la reprend après lui, et la trouverait déjà traduite.
 */
export function PageLanguage(): null {
  useEffect(openLanguage, []);
  return null;
}
