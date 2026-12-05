import type { Locale } from "@/i18n/config";

export type OfficeRouteParams = { language?: string[] };

export function getOfficeLocale(language?: readonly string[]): Locale | null {
  if (!language?.length) return "de";
  return language.length === 1 && language[0] === "en" ? "en" : null;
}

export function getOfficePath(locale: Locale) {
  return locale === "de" ? "/office" : "/office/en";
}
