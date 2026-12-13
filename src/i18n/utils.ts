// src/i18n/utils.ts
import { ui, defaultLang, languages } from "./ui";

export type Lang = keyof typeof languages;

const HTML_LANG_MAP: Record<Lang, string> = {
    es: "es",
    en: "en",
    cat: "ca",
};

const OG_LOCALE_MAP: Record<Lang, string> = {
    es: "es_ES",
    en: "en_US",
    cat: "ca_ES",
};

export function useTranslations(lang: string | undefined) {
    const safeLang = (lang && lang in ui ? lang : defaultLang) as Lang;
    return ui[safeLang];
}

export function getHtmlLang(lang: string | undefined): string {
    const safeLang = (lang && lang in ui ? lang : defaultLang) as Lang;
    return HTML_LANG_MAP[safeLang] ?? defaultLang;
}

export function getOgLocale(lang: string | undefined): string {
    const safeLang = (lang && lang in ui ? lang : defaultLang) as Lang;
    return OG_LOCALE_MAP[safeLang] ?? "es_ES";
}

// Función auxiliar para generar rutas traducidas (ej: /es/about -> /en/about)
export function getLangFromUrl(url: URL): Lang {
    const [, lang] = url.pathname.split("/");
    if (lang && lang in ui) return lang as Lang;
    return defaultLang as Lang;
}

export function getLocalizedPath(pathname: string, targetLang: Lang): string {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && segments[0] in ui) {
        segments[0] = targetLang;
        return `/${segments.join("/")}/`;
    }
    return `/${targetLang}/`;
}
