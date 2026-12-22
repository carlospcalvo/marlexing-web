import type { Content, Lang } from "../data/content";

export interface NavItem {
  label: string;
  href: string;
}

export function getNavItems(t: Content): NavItem[] {
  return [
    { label: t.nav.about, href: "#empresa" },
    { label: t.nav.services, href: "#servicios" },
    { label: t.nav.team, href: "#equipo" },
    { label: t.nav.contact, href: "#contacto" },
  ];
}

export function getHomeHref(lang: Lang): string {
  return lang === "es" ? "/" : "/en/";
}

export function getLanguageSwitch(lang: Lang, t: Content) {
  return {
    href: lang === "es" ? "/en/" : "/",
    code: lang === "es" ? "en" : "es",
    shortLabel: lang === "es" ? "EN" : "ES",
    label: t.nav.language,
  };
}
