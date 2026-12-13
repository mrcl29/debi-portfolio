import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface CarouselImage {
    id: string;
    src: ImageMetadata | string | null;
    alt: LocalizedText;
}

export const introCarouselImages: CarouselImage[] = [
    {
        id: "carousel-1",
        src: "/assets/carroussel/art_jove.webp",
        alt: {
            es: "Cartel finalista para Art Jove — Diseño gráfico",
            en: "Art Jove finalist poster — Graphic design",
            cat: "Cartell finalista per a Art Jove — Disseny gràfic",
        },
    },
    {
        id: "carousel-2",
        src: "/assets/carroussel/bdw.webp",
        alt: {
            es: "Folleto editorial para Barcelona Design Week",
            en: "Editorial brochure for Barcelona Design Week",
            cat: "Fullet editorial per a la Barcelona Design Week",
        },
    },
    {
        id: "carousel-3",
        src: "/assets/archive/jowy_definitivo.webp",
        alt: {
            es: "Diseño de vinilo para el artista Jowy",
            en: "Vinyl record design for artist Jowy",
            cat: "Disseny de vinil per a l'artista Jowy",
        },
    },
    {
        id: "carousel-4",
        src: "/assets/carroussel/decorativo.webp",
        alt: {
            es: "Composición gráfica y dirección de arte",
            en: "Graphic composition and art direction",
            cat: "Composició gràfica i direcció d'art",
        },
    },
    {
        id: "carousel-5",
        src: "/assets/carroussel/profesional.webp",
        alt: {
            es: "Identidad visual para Esment Escola Professional",
            en: "Visual identity for Esment Escola Professional",
            cat: "Identitat visual per a Esment Escola Professional",
        },
    },
];
