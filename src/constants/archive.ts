import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export const ARCHIVE_ASPECT_RATIOS = ["3:2", "4:5", "1:1", "16:9"] as const;
export type ArchiveAspectRatio = (typeof ARCHIVE_ASPECT_RATIOS)[number];

export type ArchiveTag = string;

export const ARCHIVE_TAG_LABELS: Record<string, LocalizedText> = {
    all: {
        es: "Todos",
        en: "All",
        cat: "Tots",
    },
    branding: {
        es: "Branding",
        en: "Branding",
        cat: "Branding",
    },
    editorial: {
        es: "Editorial",
        en: "Editorial",
        cat: "Editorial",
    },
    packaging: {
        es: "Packaging",
        en: "Packaging",
        cat: "Packaging",
    },
    señaletica: {
        es: "Señalética",
        en: "Signage",
        cat: "Senyalètica",
    },
    campañas: {
        es: "Campañas",
        en: "Campaigns",
        cat: "Campanyes",
    },
    otros: {
        es: "Otros",
        en: "Other",
        cat: "Altres",
    },
};

export function getArchiveTagLabel(tag: string, locale: LocaleKey): string {
    const mapped = ARCHIVE_TAG_LABELS[tag]?.[locale];
    if (mapped) return mapped;

    return tag
        .trim()
        .replace(/-/g, " ")
        .replace(/^\w/, (char) => char.toUpperCase());
}

export interface ArchiveItem {
    id: string;
    path: ImageMetadata | string | null;
    tag: ArchiveTag;
    alt: LocalizedText;
    type: LocalizedText;
    year: number;
    aspectRatio: ArchiveAspectRatio;
    baseWidth: number;
}

export const archiveItems: ArchiveItem[] = [
    {
        id: "archive-01",
        path: null,
        tag: "branding",
        alt: {
            es: "Sistema de identidad Monolith",
            en: "Monolith Identity System",
            cat: "Sistema d'identitat Monolith",
        },
        type: {
            es: "Identidad visual",
            en: "Visual Identity",
            cat: "Identitat visual",
        },
        year: 2026,
        aspectRatio: "3:2",
        baseWidth: 580,
    },
    {
        id: "archive-02",
        path: null,
        tag: "editorial",
        alt: {
            es: "Monografía tipográfica Volumen IV",
            en: "Typographic Monograph Volume IV",
            cat: "Monografia tipogràfica Volum IV",
        },
        type: {
            es: "Editorial",
            en: "Editorial",
            cat: "Editorial",
        },
        year: 2025,
        aspectRatio: "4:5",
        baseWidth: 260,
    },
    {
        id: "archive-03",
        path: null,
        tag: "packaging",
        alt: {
            es: "Serie de envases Botánica",
            en: "Botánica Packaging Series",
            cat: "Sèrie d'envasos Botànica",
        },
        type: {
            es: "Packaging",
            en: "Packaging",
            cat: "Packaging",
        },
        year: 2025,
        aspectRatio: "1:1",
        baseWidth: 310,
    },
    {
        id: "archive-04",
        path: null,
        tag: "digital",
        alt: {
            es: "Archivo interactivo Sonar Lab",
            en: "Sonar Lab Interactive Archive",
            cat: "Arxiu interactiu Sonar Lab",
        },
        type: {
            es: "Diseño digital",
            en: "Digital Design",
            cat: "Disseny digital",
        },
        year: 2024,
        aspectRatio: "16:9",
        baseWidth: 540,
    },
    {
        id: "archive-05",
        path: null,
        tag: "art-direction",
        alt: {
            es: "Estudio cromático Terrazo",
            en: "Terrazo Chromatic Study",
            cat: "Estudi cromàtic Terrazo",
        },
        type: {
            es: "Dirección de arte",
            en: "Art Direction",
            cat: "Direcció d'art",
        },
        year: 2024,
        aspectRatio: "4:5",
        baseWidth: 340,
    },
    {
        id: "archive-06",
        path: null,
        tag: "branding",
        alt: {
            es: "Señalética y papelería Kinetik",
            en: "Kinetik Signage & Stationery",
            cat: "Senyalètica i papereria Kinetik",
        },
        type: {
            es: "Branding",
            en: "Branding",
            cat: "Branding",
        },
        year: 2023,
        aspectRatio: "16:9",
        baseWidth: 465,
    },
    {
        id: "archive-07",
        path: null,
        tag: "editorial",
        alt: {
            es: "Catálogo de exposición Bruma",
            en: "Bruma Exhibition Catalog",
            cat: "Catàleg d'exposició Bruma",
        },
        type: {
            es: "Publicación",
            en: "Publication",
            cat: "Publicació",
        },
        year: 2023,
        aspectRatio: "3:2",
        baseWidth: 410,
    },
    {
        id: "archive-08",
        path: null,
        tag: "packaging",
        alt: {
            es: "Edición limitada Café Altura",
            en: "Café Altura Limited Edition",
            cat: "Edició limitada Cafè Altura",
        },
        type: {
            es: "Packaging",
            en: "Packaging",
            cat: "Packaging",
        },
        year: 2022,
        aspectRatio: "4:5",
        baseWidth: 215,
    },
    {
        id: "archive-09",
        path: null,
        tag: "digital",
        alt: {
            es: "Sistema modular Grid 09",
            en: "Grid 09 Modular System",
            cat: "Sistema modular Grid 09",
        },
        type: {
            es: "Interfaz",
            en: "Interface",
            cat: "Interfície",
        },
        year: 2022,
        aspectRatio: "1:1",
        baseWidth: 240,
    },
    {
        id: "archive-10",
        path: null,
        tag: "art-direction",
        alt: {
            es: "Campaña de otoño Silencio",
            en: "Silencio Autumn Campaign",
            cat: "Campanya de tardor Silencio",
        },
        type: {
            es: "Campaña",
            en: "Campaign",
            cat: "Campanya",
        },
        year: 2021,
        aspectRatio: "3:2",
        baseWidth: 295,
    },
    {
        id: "archive-11",
        path: null,
        tag: "branding",
        alt: {
            es: "Monograma y sello Atelier Norte",
            en: "Atelier Norte Monogram & Seal",
            cat: "Monograma i segell Atelier Norte",
        },
        type: {
            es: "Identidad",
            en: "Identity",
            cat: "Identitat",
        },
        year: 2020,
        aspectRatio: "1:1",
        baseWidth: 390,
    },
    {
        id: "archive-12",
        path: null,
        tag: "editorial",
        alt: {
            es: "Archivo impreso Trazo Inicial",
            en: "Trazo Inicial Print Archive",
            cat: "Arxiu imprès Traç Inicial",
        },
        type: {
            es: "Dossier",
            en: "Dossier",
            cat: "Dossier",
        },
        year: 2019,
        aspectRatio: "16:9",
        baseWidth: 355,
    },
];
