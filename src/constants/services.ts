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
            en: "Identidad corporativa",
            cat: "Identidad corporativa",
        },
        description: {
            es: "Logotipos // Sistemas visuales completos",
            en: "Logotipos // Sistemas visuales completos",
            cat: "Logotipos // Sistemas visuales completos",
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
            en: "Estrategia // Naming  // Tono y voz de marca",
            cat: "Estrategia // Naming  // Tono y voz de marca",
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
            en: "Libros // Revistas // Catálogos",
            cat: "Libros // Revistas // Catálogos",
        },
    },
    {
        id: "service-4",
        title: {
            es: "Presentaciones",
            en: "Presentaciones",
            cat: "Presentaciones",
        },
        description: {
            es: "Documentos digitales",
            en: "Documentos digitales",
            cat: "Documentos digitales",
        },
    },
    {
        id: "service-5",
        title: {
            es: "Merchandising",
            en: "Digital Design",
            cat: "Disseny digital",
        },
        description: {
            es: "Bolsas // Camisetas // Roll-ups",
            en: "Bolsas // Camisetas // Roll-ups",
            cat: "Bolsas // Camisetas // Roll-ups",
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
            en: "Envases // Etiquetas // Fajas",
            cat: "Envases // Etiquetas // Fajas",
        },
    },
    {
        id: "service-7",
        title: {
            es: "Señalética",
            en: "Señalética",
            cat: "Señalética",
        },
        description: {
            es: "Orientación y espacios de marca.",
            en: "Orientación y espacios de marca.",
            cat: "Orientación y espacios de marca.",
        },
    },
    {
        id: "service-8",
        title: {
            es: "Comunicación visual",
            en: "Comunicación visual",
            cat: "Comunicación visual",
        },
        description: {
            es: "RRSS",
            en: "RRSS",
            cat: "RRSS",
        },
    },
];
