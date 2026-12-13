import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface ProcessStep {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
}

export const processSteps: ProcessStep[] = [
    {
        id: "step-1",
        title: {
            es: "Investigación",
            en: "Research",
            cat: "Recerca",
        },
        description: {
            es: "Entender cliente, público y contexto",
            en: "Understand client, audience, and context",
            cat: "Entendre client, públic i context",
        },
    },
    {
        id: "step-2",
        title: {
            es: "Conceptualización",
            en: "Conceptualization",
            cat: "Conceptualització",
        },
        description: {
            es: "Definir la estrategia // Moodboards",
            en: "Define the strategy // Moodboards",
            cat: "Definir l'estratègia // Moodboards",
        },
    },
    {
        id: "step-3",
        title: {
            es: "Diseño",
            en: "Design",
            cat: "Disseny",
        },
        description: {
            es: "Exploración visual definir sistema",
            en: "Visual exploration and system definition",
            cat: "Exploració visual i definició del sistema",
        },
    },
    {
        id: "step-4",
        title: {
            es: "Desarrollo",
            en: "Development",
            cat: "Desenvolupament",
        },
        description: {
            es: "Aplicaciones, pruebas y ajustes",
            en: "Applications, testing, and refinements",
            cat: "Aplicacions, proves i ajustos",
        },
    },
    {
        id: "step-5",
        title: {
            es: "Entrega",
            en: "Delivery",
            cat: "Lliurament",
        },
        description: {
            es: "Archivos, guía de uso y soporte",
            en: "Files, usage guidelines, and support",
            cat: "Arxius, guia d'ús i suport",
        },
    },
];
