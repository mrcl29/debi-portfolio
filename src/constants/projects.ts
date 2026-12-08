import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface ProjectItem {
    id: string;
    image: ImageMetadata | string | null;
    imageAlt: LocalizedText;
    caption: LocalizedText;
    overline: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    description: LocalizedText;
    linkLabel: LocalizedText;
    href: string;
}

export const projects: ProjectItem[] = [
    {
        id: "project-1",
        image: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_2.jpg",
        imageAlt: {
            es: "The Pyrenees Issue // Dirección de Arte",
            en: "The Pyrenees Issue // Dirección de Arte",
            cat: "The Pyrenees Issue // Dirección de Arte",
        },
        caption: {
            es: "The Pyrenees Issue // Dirección de Arte",
            en: "The Pyrenees Issue // Dirección de Arte",
            cat: "The Pyrenees Issue // Dirección de Arte",
        },
        overline: {
            es: "Editorial de moda // Dirección Artística · 2026 · The Pyrinees Issue",
            en: "Editorial de moda // Dirección Artística · 2026 · The Pyrinees Issue",
            cat: "Editorial de moda // Dirección Artística · 2026 · The Pyrinees Issue",
        },
        title: {
            es: "THE PYRENEES ISSUE",
            en: "THE PYRENEES ISSUE",
            cat: "THE PYRENEES ISSUE",
        },
        subtitle: {
            es: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            en: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            cat: "La montaña no cambió. Cambiaron los ojos que la miraban.",
        },
        description: {
            es: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            en: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            cat: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "Ver proyecto",
            cat: "Ver proyecto",
        },
        href: "#projects",
    },
    {
        id: "project-2",
        image: "/assets/projects/esment_escola_profesional/esment_escola_profesional.png",
        imageAlt: {
            es: "Conectar con la nueva generación // Branding",
            en: "Conectar con la nueva generación // Branding",
            cat: "Conectar con la nueva generación // Branding",
        },
        caption: {
            es: "Conectar con la nueva generación // Branding",
            en: "Conectar con la nueva generación // Branding",
            cat: "Conectar con la nueva generación // Branding",
        },
        overline: {
            es: "Branding · 2025 · Esment Escola Professional",
            en: "Branding · 2025 · Esment Escola Professional",
            cat: "Branding · 2025 · Esment Escola Professional",
        },
        title: {
            es: "ESMENT ESCOLA PROFESSIONAL",
            en: "ESMENT ESCOLA PROFESSIONAL",
            cat: "ESMENT ESCOLA PROFESSIONAL",
        },
        subtitle: {
            es: "Conectar con la nueva Generación.",
            en: "Conectar con la nueva Generación.",
            cat: "Conectar con la nueva Generación.",
        },
        description: {
            es: "Rediseño integral de la identidad visual de la escuela con el objetivo de acercarla a un público joven, reforzar su personalidad de marca y mejorar su conexión con el entorno.A través de un lenguaje gráfico contemporáneo, accesible y dinámico, el proyecto moderniza la comunicación de la institución sin perder su esencia educativa.",
            en: "Rediseño integral de la identidad visual de la escuela con el objetivo de acercarla a un público joven, reforzar su personalidad de marca y mejorar su conexión con el entorno.A través de un lenguaje gráfico contemporáneo, accesible y dinámico, el proyecto moderniza la comunicación de la institución sin perder su esencia educativa.",
            cat: "Rediseño integral de la identidad visual de la escuela con el objetivo de acercarla a un público joven, reforzar su personalidad de marca y mejorar su conexión con el entorno.A través de un lenguaje gráfico contemporáneo, accesible y dinámico, el proyecto moderniza la comunicación de la institución sin perder su esencia educativa.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "Ver proyecto",
            cat: "Ver proyecto",
        },
        href: "#projects",
    },
    {
        id: "project-3",
        image: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella.jpg",
        imageAlt: {
            es: "Un paseo por Esment // Dirección de un Evento",
            en: "Un paseo por Esment // Dirección de un Evento",
            cat: "Un paseo por Esment // Dirección de un Evento",
        },
        caption: {
            es: "Un paseo por Esment // Dirección de un Evento",
            en: "Un paseo por Esment // Dirección de un Evento",
            cat: "Un paseo por Esment // Dirección de un Evento",
        },
        overline: {
            es: "Dirección de un Evento · 2026 · Un paseo por Esment",
            en: "Dirección de un Evento · 2026 · Un paseo por Esment",
            cat: "Dirección de un Evento · 2026 · Un paseo por Esment",
        },
        title: {
            es: "UN PASEO POR ESMENT",
            en: "UN PASEO POR ESMENT",
            cat: "UN PASEO POR ESMENT",
        },
        subtitle: {
            es: "Congreso anual corporativo.",
            en: "Congreso anual corporativo.",
            cat: "Congreso anual corporativo.",
        },
        description: {
            es: "Evento anual que reúne a usuarios, familias, profesionales y colaboradores de Esment en una jornada de actividades, talleres y encuentros centrados en la inclusión y la comunidad.Para esta edición se desarrolló una identidad visual propia inspirada en los espacios del evento, aplicada a soportes físicos y digitales, creando una experiencia coherente, accesible y cercana en todos los puntos de contacto.",
            en: "Evento anual que reúne a usuarios, familias, profesionales y colaboradores de Esment en una jornada de actividades, talleres y encuentros centrados en la inclusión y la comunidad.Para esta edición se desarrolló una identidad visual propia inspirada en los espacios del evento, aplicada a soportes físicos y digitales, creando una experiencia coherente, accesible y cercana en todos los puntos de contacto.",
            cat: "Evento anual que reúne a usuarios, familias, profesionales y colaboradores de Esment en una jornada de actividades, talleres y encuentros centrados en la inclusión y la comunidad.Para esta edición se desarrolló una identidad visual propia inspirada en los espacios del evento, aplicada a soportes físicos y digitales, creando una experiencia coherente, accesible y cercana en todos los puntos de contacto.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "Ver proyecto",
            cat: "Ver proyecto",
        },
        href: "#projects",
    },
    {
        id: "project-4",
        image: "/assets/projects/art_jove/art_jove.jpg",
        imageAlt: {
            es: "Revista Umbral · imagen principal",
            en: "Revista Umbral · imagen principal",
            cat: "Revista Umbral · imagen principal",
        },
        caption: {
            es: "Revista Umbral · imagen principal",
            en: "Revista Umbral · imagen principal",
            cat: "Revista Umbral · imagen principal",
        },
        overline: {
            es: "Cartelería · 2024 · Concurso Art Jove (Diseño gráfico)",
            en: "Cartelería · 2024 · Concurso Art Jove (Diseño gráfico)",
            cat: "Cartelería · 2024 · Concurso Art Jove (Diseño gráfico)",
        },
        title: {
            es: "FINALISTA  // ART JOVE",
            en: "FINALISTA  // ART JOVE",
            cat: "FINALISTA  // ART JOVE",
        },
        subtitle: {
            es: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            en: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            cat: "La montaña no cambió. Cambiaron los ojos que la miraban.",
        },
        description: {
            es: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            en: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            cat: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "Ver proyecto",
            cat: "Ver proyecto",
        },
        href: "#projects",
    },
];
