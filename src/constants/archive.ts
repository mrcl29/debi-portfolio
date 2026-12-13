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
    year: string;
    aspectRatio: ArchiveAspectRatio;
    baseWidth: number;
}

export const archiveItems: ArchiveItem[] = [
    {
        id: "archive-01",
        path: "/assets/archive/esment_escola.webp",
        tag: "branding",
        alt: {
            es: "RRSS - Esment Escola",
            en: "Social Media - Esment Escola",
            cat: "XXSS - Esment Escola",
        },
        type: {
            es: "Branding",
            en: "Branding",
            cat: "Branding",
        },
        year: "2019",
        aspectRatio: "4:5",
        baseWidth: 400,
    },
    {
        id: "archive-02",
        path: "/assets/archive/palma.webp",
        tag: "editorial",
        alt: {
            es: "PALMA",
            en: "PALMA",
            cat: "PALMA",
        },
        type: {
            es: "KODAK Ultramax",
            en: "KODAK Ultramax",
            cat: "KODAK Ultramax",
        },
        year: "",
        aspectRatio: "16:9",
        baseWidth: 500,
    },
    {
        id: "archive-03",
        path: "/assets/archive/app.webp",
        tag: "branding",
        alt: {
            es: "Diseño APP - Método 6",
            en: "App Design - Método 6",
            cat: "Disseny APP - Método 6",
        },
        type: {
            es: "Branding",
            en: "Branding",
            cat: "Branding",
        },
        year: "2024",
        aspectRatio: "4:5",
        baseWidth: 310,
    },
    {
        id: "archive-04",
        path: "/assets/archive/london_2022.webp",
        tag: "otros",
        alt: {
            es: "LONDON 2022",
            en: "LONDON 2022",
            cat: "LONDON 2022",
        },
        type: {
            es: "Fujifilm Superia X-tra",
            en: "Fujifilm Superia X-tra",
            cat: "Fujifilm Superia X-tra",
        },
        year: "",
        aspectRatio: "16:9",
        baseWidth: 560,
    },
    {
        id: "archive-05",
        path: "/assets/archive/london.webp",
        tag: "otros",
        alt: {
            es: "LONDON",
            en: "LONDON",
            cat: "LONDON",
        },
        type: {
            es: "Fujifilm Superia X-tra",
            en: "Fujifilm Superia X-tra",
            cat: "Fujifilm Superia X-tra",
        },
        year: "",
        aspectRatio: "4:5",
        baseWidth: 300,
    },
    {
        id: "archive-06",
        path: "/assets/archive/italia.webp",
        tag: "branding",
        alt: {
            es: "ITALIA",
            en: "ITALY",
            cat: "ITÀLIA",
        },
        type: {
            es: "AGFA - B&N",
            en: "AGFA - B&W",
            cat: "AGFA - B&N",
        },
        year: "",
        aspectRatio: "4:5",
        baseWidth: 340,
    },
    {
        id: "archive-07",
        path: "/assets/archive/bolsa_de_tela.webp",
        tag: "branding",
        alt: {
            es: "Bolsa de tela - Esment Escola Professional",
            en: "Tote bag - Esment Escola Professional",
            cat: "Bossa de tela - Esment Escola Professional",
        },
        type: {
            es: "Branding",
            en: "Branding",
            cat: "Branding",
        },
        year: "2024",
        aspectRatio: "1:1",
        baseWidth: 280,
    },
    {
        id: "archive-08",
        path: "/assets/archive/italia_2023.webp",
        tag: "otros",
        alt: {
            es: "ITALIA 2023",
            en: "ITALY 2023",
            cat: "ITÀLIA 2023",
        },
        type: {
            es: "KODAK GOLD",
            en: "KODAK GOLD",
            cat: "KODAK GOLD",
        },
        year: "",
        aspectRatio: "3:2",
        baseWidth: 550,
    },
    {
        id: "archive-09",
        path: "/assets/archive/senal_de_orientacion.webp",
        tag: "señaletica",
        alt: {
            es: "Señal de orientación",
            en: "Wayfinding sign",
            cat: "Senyal d'orientació",
        },
        type: {
            es: "Señalética",
            en: "Signage",
            cat: "Senyalètica",
        },
        year: "2020",
        aspectRatio: "16:9",
        baseWidth: 550,
    },
    {
        id: "archive-10",
        path: "/assets/archive/2.webp",
        tag: "editorial",
        alt: {
            es: "Dirección de Arte",
            en: "Art Direction",
            cat: "Direcció d'Art",
        },
        type: {
            es: "Presa de Escales",
            en: "Presa de Escales",
            cat: "Presa d'Escales",
        },
        year: "",
        aspectRatio: "4:5",
        baseWidth: 400,
    },
    {
        id: "archive-11",
        path: "/assets/archive/jowy_definitivo.webp",
        tag: "editorial",
        alt: {
            es: "Vinilo",
            en: "Vinyl",
            cat: "Vinil",
        },
        type: {
            es: "Artista Jowy",
            en: "Artist Jowy",
            cat: "Artista Jowy",
        },
        year: "",
        aspectRatio: "1:1",
        baseWidth: 400,
    },
    {
        id: "archive-12",
        path: "/assets/archive/composicion.webp",
        tag: "editorial",
        alt: {
            es: "Folleto Barcelona Design Week",
            en: "Barcelona Design Week Brochure",
            cat: "Fullet Barcelona Design Week",
        },
        type: {
            es: "",
            en: "",
            cat: "",
        },
        year: "",
        aspectRatio: "3:2",
        baseWidth: 550,
    },
];
