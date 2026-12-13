import type { ImageMetadata } from "astro";

export interface CarouselImage {
    id: string;
    src: ImageMetadata | string | null;
    alt: string;
}

export const introCarouselImages: CarouselImage[] = [
    {
        id: "carousel-1",
        src: "/assets/carroussel/art_jove.png",
        alt: "Proyecto editorial 1",
    },
    {
        id: "carousel-2",
        src: "/assets/carroussel/bdw.jpg",
        alt: "Proyecto editorial 2",
    },
    {
        id: "carousel-3",
        src: "/assets/carroussel/jowy_definitivo.png",
        alt: "Proyecto editorial 3",
    },
    {
        id: "carousel-4",
        src: "/assets/carroussel/decorativo.png",
        alt: "Proyecto editorial 4",
    },
    {
        id: "carousel-5",
        src: "/assets/carroussel/profesional.jpg",
        alt: "Proyecto editorial 5",
    },
];
