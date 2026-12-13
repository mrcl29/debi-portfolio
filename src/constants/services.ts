import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface ServiceItem {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
}

export const services: ServiceItem[] = [
    {
        id: "service-1",
        title: {
            es: "Identidad corporativa",
            en: "Corporate Identity",
            cat: "Identitat corporativa",
        },
        description: {
            es: "Logotipos // Sistemas visuales completos",
            en: "Logos // Complete visual systems",
            cat: "Logotips // Sistemes visuals complets",
        },
    },
    {
        id: "service-2",
        title: {
            es: "Branding",
            en: "Branding",
            cat: "Branding",
        },
        description: {
            es: "Estrategia // Naming  // Tono y voz de marca",
            en: "Strategy // Naming // Brand tone & voice",
            cat: "Estratègia // Naming // To i veu de marca",
        },
    },
    {
        id: "service-3",
        title: {
            es: "Diseño editorial",
            en: "Editorial Design",
            cat: "Disseny editorial",
        },
        description: {
            es: "Libros // Revistas // Catálogos",
            en: "Books // Magazines // Catalogs",
            cat: "Llibres // Revistes // Catàlegs",
        },
    },
    {
        id: "service-4",
        title: {
            es: "Presentaciones",
            en: "Presentations",
            cat: "Presentacions",
        },
        description: {
            es: "Documentos digitales",
            en: "Digital documents",
            cat: "Documents digitals",
        },
    },
    {
        id: "service-5",
        title: {
            es: "Merchandising",
            en: "Merchandising",
            cat: "Marxandatge",
        },
        description: {
            es: "Bolsas // Camisetas // Roll-ups",
            en: "Tote bags // T-shirts // Roll-ups",
            cat: "Bosses // Samarretes // Roll-ups",
        },
    },
    {
        id: "service-6",
        title: {
            es: "Packaging",
            en: "Packaging",
            cat: "Packaging",
        },
        description: {
            es: "Envases // Etiquetas // Fajas",
            en: "Containers // Labels // Belly bands",
            cat: "Envasos // Etiquetes // Faixes",
        },
    },
    {
        id: "service-7",
        title: {
            es: "Señalética",
            en: "Signage",
            cat: "Senyalètica",
        },
        description: {
            es: "Orientación y espacios de marca.",
            en: "Wayfinding and brand spaces.",
            cat: "Orientació i espais de marca.",
        },
    },
    {
        id: "service-8",
        title: {
            es: "Comunicación visual",
            en: "Visual Communication",
            cat: "Comunicació visual",
        },
        description: {
            es: "RRSS",
            en: "Social Media",
            cat: "XXSS",
        },
    },
];
