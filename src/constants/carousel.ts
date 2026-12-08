import type { ImageMetadata } from "astro";

export interface CarouselImage {
    id: string;
    src: ImageMetadata | string | null;
    alt: string;
}

export const introCarouselImages: CarouselImage[] = [
    { id: "carousel-1", src: null, alt: "Proyecto editorial 1" },
    { id: "carousel-2", src: null, alt: "Proyecto editorial 2" },
    { id: "carousel-3", src: null, alt: "Proyecto editorial 3" },
    { id: "carousel-4", src: null, alt: "Proyecto editorial 4" },
    { id: "carousel-5", src: null, alt: "Proyecto editorial 5" },
    { id: "carousel-6", src: null, alt: "Proyecto editorial 6" },
];
