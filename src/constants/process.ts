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
            en: "Investigación",
            cat: "Investigación",
        },
        description: {
            es: "Entender cliente, público y contexto",
            en: "Entender cliente, público y contexto",
            cat: "Entender cliente, público y contexto",
        },
    },
    {
        id: "step-2",
        title: {
            es: "Conceptualización",
            en: "Conceptualización",
            cat: "Conceptualización",
        },
        description: {
            es: "Definir la estrategia // Moodboards",
            en: "Definir la estrategia // Moodboards",
            cat: "Definir la estrategia // Moodboards",
        },
    },
    {
        id: "step-3",
        title: {
            es: "Diseño",
            en: "Diseño",
            cat: "Diseño",
        },
        description: {
            es: "Exploración visual definir sistema",
            en: "Exploración visual definir sistema",
            cat: "Exploración visual definir sistema",
        },
    },
    {
        id: "step-4",
        title: {
            es: "Desarrollo",
            en: "Desarrollo",
            cat: "Desarrollo",
        },
        description: {
            es: "Aplicaciones, pruebas y ajustes",
            en: "Aplicaciones, pruebas y ajustes",
            cat: "Aplicaciones, pruebas y ajustes",
        },
    },
    {
        id: "step-5",
        title: {
            es: "Entrega",
            en: "Entrega",
            cat: "Entrega",
        },
        description: {
            es: "Archivos, guía de uso y soporte",
            en: "Archivos, guía de uso y soporte",
            cat: "Archivos, guía de uso y soporte",
        },
    },
];
