import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface IntroPhoto {
    id: string;
    src: ImageMetadata | string | null;
    alt: LocalizedText;
}

export const INTRO_PHOTO_INTERVAL_MS = 1000;

export const introPhotos: IntroPhoto[] = [
    {
        id: "intro-photo-1",
        src: "/assets/carroussel/art_jove.webp",
        alt: {
            es: "Cartel finalista para Art Jove — Diseño gráfico",
            en: "Art Jove finalist poster — Graphic design",
            cat: "Cartell finalista per a Art Jove — Disseny gràfic",
        },
    },
    {
        id: "intro-photo-2",
        src: "/assets/carroussel/bdw.webp",
        alt: {
            es: "Folleto editorial para Barcelona Design Week",
            en: "Editorial brochure for Barcelona Design Week",
            cat: "Fullet editorial per a la Barcelona Design Week",
        },
    },
    {
        id: "intro-photo-3",
        src: "/assets/carroussel/decorativo.webp",
        alt: {
            es: "Composición gráfica y dirección de arte",
            en: "Graphic composition and art direction",
            cat: "Composició gràfica i direcció d'art",
        },
    },
    {
        id: "intro-photo-4",
        src: "/assets/carroussel/profesional.webp",
        alt: {
            es: "Identidad visual para Esment Escola Professional",
            en: "Visual identity for Esment Escola Professional",
            cat: "Identitat visual per a Esment Escola Professional",
        },
    },
];
