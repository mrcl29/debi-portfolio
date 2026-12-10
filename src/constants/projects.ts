import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;
export type ProjectAspectRatio = "3:2" | "4:5" | "1:1" | "16:9";

export interface ProjectGalleryImage {
    id: string;
    src: ImageMetadata | string | null;
    alt: LocalizedText;
    aspectRatio?: ProjectAspectRatio;
}

export interface ProjectDetailMetaItem {
    label: LocalizedText;
    value: LocalizedText;
}

export interface ProjectDetailBlock {
    heading: LocalizedText;
    body: LocalizedText;
}

export interface ProjectDetails {
    summary: LocalizedText;
    meta: ProjectDetailMetaItem[];
    blocks: ProjectDetailBlock[];
}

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
    closeLabel: LocalizedText;
    href: string;
    gallery: ProjectGalleryImage[];
    details: ProjectDetails;
}

const defaultCloseLabel: LocalizedText = {
    es: "Cerrar proyecto",
    en: "Close project",
    cat: "Tancar projecte",
};

export const projects: ProjectItem[] = [
    {
        id: "project-1",
        image: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_2.jpg",
        imageAlt: {
            es: "The Pyrenees Issue // Dirección de Arte",
            en: "The Pyrenees Issue // Art Direction",
            cat: "The Pyrenees Issue // Direcció d'Art",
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
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-1-slide-1",
                src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue.png",
                alt: {
                    es: "The Pyrenees Issue — Maquetación y portada editorial",
                    en: "The Pyrenees Issue — Editorial layout and cover",
                    cat: "The Pyrenees Issue — Maquetació i portada editorial",
                },
                aspectRatio: "4:5",
            },
            {
                id: "project-1-slide-2",
                src: null,
                alt: {
                    es: "Prueba 02 // Pliego interior 3:2",
                    en: "Sample 02 // Interior spread 3:2",
                    cat: "Prova 02 // Plec interior 3:2",
                },
                aspectRatio: "3:2",
            },
            {
                id: "project-1-slide-3",
                src: null,
                alt: {
                    es: "Prueba 03 // Detalle tipográfico 1:1",
                    en: "Sample 03 // Typographic detail 1:1",
                    cat: "Prova 03 // Detall tipogràfic 1:1",
                },
                aspectRatio: "1:1",
            },
        ],
        details: {
            summary: {
                es: "Desarrollo de contenido de prueba para la vista ampliada del proyecto: dirección creativa, narrativa fotográfica y sistema editorial aplicado a publicación impresa y digital.",
                en: "Test overview copy for the expanded project view: creative direction, photographic narrative, and editorial system applied across print and digital.",
                cat: "Desenvolupament de contingut de prova per a la vista ampliada del projecte: direcció creativa, narrativa fotogràfica i sistema editorial aplicat a publicació impresa i digital.",
            },
            meta: [
                {
                    label: { es: "Cliente", en: "Client", cat: "Client" },
                    value: { es: "The Pyrenees Issue", en: "The Pyrenees Issue", cat: "The Pyrenees Issue" },
                },
                {
                    label: { es: "Año", en: "Year", cat: "Any" },
                    value: { es: "2026", en: "2026", cat: "2026" },
                },
                {
                    label: { es: "Disciplina", en: "Discipline", cat: "Disciplina" },
                    value: {
                        es: "Dirección de Arte & Editorial",
                        en: "Art Direction & Editorial",
                        cat: "Direcció d'Art i Editorial",
                    },
                },
                {
                    label: { es: "Entregables", en: "Deliverables", cat: "Entregables" },
                    value: {
                        es: "Editorial impresa, estilismo, dirección visual",
                        en: "Print editorial, styling, visual direction",
                        cat: "Editorial impresa, estilisme, direcció visual",
                    },
                },
            ],
            blocks: [
                {
                    heading: {
                        es: "01 // Concepto y narrativa",
                        en: "01 // Concept & narrative",
                        cat: "01 // Concepte i narrativa",
                    },
                    body: {
                        es: "Contenido de prueba sobre el enfoque conceptual del proyecto. Se construyó una atmósfera visual basada en el contraste entre lo cotidiano del entorno rural y una mirada editorial contemporánea, equilibrando textura analógica, ritmo de página y composición limpia.",
                        en: "Placeholder copy detailing the conceptual approach of the project. A visual atmosphere was built around the contrast between everyday rural surroundings and a contemporary editorial gaze, balancing analog texture, page rhythm, and clean composition.",
                        cat: "Contingut de prova sobre l'enfocament conceptual del projecte. Es va construir una atmosfera visual basada en el contrast entre la quotidianitat de l'entorn rural i una mirada editorial contemporània, equilibrant textura analògica, ritme de pàgina i composició neta.",
                    },
                },
                {
                    heading: {
                        es: "02 // Sistema visual y ejecución",
                        en: "02 // Visual system & execution",
                        cat: "02 // Sistema visual i execució",
                    },
                    body: {
                        es: "Contenido de prueba sobre la ejecución y producción. La retícula modular combina titulares expresivos con pies de foto técnicos, facilitando la lectura en pliegos dobles y adaptándose con naturalidad a piezas digitales de acompañamiento.",
                        en: "Placeholder copy covering execution and production. The modular grid pairs expressive headlines with technical captions, supporting smooth reading across double spreads and adapting cleanly to accompanying digital assets.",
                        cat: "Contingut de prova sobre l'execució i producció. La retícula modular combina titulars expressius amb peus de foto tècnics, facilitant la lectura en plecs dobles i adaptant-se amb naturalitat a peces digitals d'acompanyament.",
                    },
                },
            ],
        },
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
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-2-slide-1",
                src: null,
                alt: {
                    es: "Prueba 01 // Sistema tipográfico 4:5",
                    en: "Sample 01 // Typographic system 4:5",
                    cat: "Prova 01 // Sistema tipogràfic 4:5",
                },
                aspectRatio: "4:5",
            },
            {
                id: "project-2-slide-2",
                src: null,
                alt: {
                    es: "Prueba 02 // Aplicaciones sociales 1:1",
                    en: "Sample 02 // Social applications 1:1",
                    cat: "Prova 02 // Aplicacions socials 1:1",
                },
                aspectRatio: "1:1",
            },
            {
                id: "project-2-slide-3",
                src: null,
                alt: {
                    es: "Prueba 03 // Señalética de campus 3:2",
                    en: "Sample 03 // Campus wayfinding 3:2",
                    cat: "Prova 03 // Senyalètica de campus 3:2",
                },
                aspectRatio: "3:2",
            },
        ],
        details: {
            summary: {
                es: "Desarrollo de contenido de prueba para el caso de estudio de Esment Escola Professional: arquitectura de marca, paleta cromática y aplicaciones educativas.",
                en: "Test overview copy for the Esment Escola Professional case study: brand architecture, color palette, and educational touchpoints.",
                cat: "Desenvolupament de contingut de prova per al cas d'estudi d'Esment Escola Professional: arquitectura de marca, paleta cromàtica i aplicacions educatives.",
            },
            meta: [
                {
                    label: { es: "Cliente", en: "Client", cat: "Client" },
                    value: {
                        es: "Esment Escola Professional",
                        en: "Esment Escola Professional",
                        cat: "Esment Escola Professional",
                    },
                },
                {
                    label: { es: "Año", en: "Year", cat: "Any" },
                    value: { es: "2025", en: "2025", cat: "2025" },
                },
                {
                    label: { es: "Disciplina", en: "Discipline", cat: "Disciplina" },
                    value: {
                        es: "Identidad Visual & Branding",
                        en: "Visual Identity & Branding",
                        cat: "Identitat Visual i Branding",
                    },
                },
                {
                    label: { es: "Entregables", en: "Deliverables", cat: "Entregables" },
                    value: {
                        es: "Manual de marca, papelería, kit digital",
                        en: "Brand guidelines, stationery, digital kit",
                        cat: "Manual de marca, papereria, kit digital",
                    },
                },
            ],
            blocks: [
                {
                    heading: {
                        es: "01 // Reto y posicionamiento",
                        en: "01 // Challenge & positioning",
                        cat: "01 // Repte i posicionament",
                    },
                    body: {
                        es: "Contenido de prueba sobre el diagnóstico inicial de marca. El objetivo principal era actualizar la percepción de la escuela manteniendo la cercanía institucional, definiendo códigos visuales claros para futuros estudiantes y familias.",
                        en: "Placeholder copy describing the initial brand audit. The main objective was to refresh how the school is perceived while preserving institutional warmth, establishing clear visual codes for prospective students and families.",
                        cat: "Contingut de prova sobre el diagnòstic inicial de marca. L'objectiu principal era actualitzar la percepció de l'escola mantenint la proximitat institucional, definint codis visuals clars per a futurs estudiants i famílies.",
                    },
                },
                {
                    heading: {
                        es: "02 // Identidad en movimiento",
                        en: "02 // Identity in motion",
                        cat: "02 // Identitat en moviment",
                    },
                    body: {
                        es: "Contenido de prueba sobre el despliegue multicanal. Se diseñaron plantillas flexibles para campañas de matriculación, soportes físicos de aula y piezas digitales que garantizan coherencia en todo el ecosistema.",
                        en: "Placeholder copy detailing multi-channel rollout. Flexible templates were crafted for enrollment campaigns, physical classroom materials, and digital assets ensuring consistency across the ecosystem.",
                        cat: "Contingut de prova sobre el desplegament multicanal. Es van dissenyar plantilles flexibles per a campanyes de matriculació, suports físics d'aula i peces digitals que garanteixen coherència a tot l'ecosistema.",
                    },
                },
            ],
        },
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
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-3-slide-1",
                src: null,
                alt: {
                    es: "Prueba 01 // Cartelería direccional 4:5",
                    en: "Sample 01 // Directional signage 4:5",
                    cat: "Prova 01 // Cartelleria direccional 4:5",
                },
                aspectRatio: "4:5",
            },
            {
                id: "project-3-slide-2",
                src: null,
                alt: {
                    es: "Prueba 02 // Acreditaciones y gráfica 1:1",
                    en: "Sample 02 // Badges & event graphics 1:1",
                    cat: "Prova 02 // Acreditacions i gràfica 1:1",
                },
                aspectRatio: "1:1",
            },
            {
                id: "project-3-slide-3",
                src: null,
                alt: {
                    es: "Prueba 03 // Escenografía general 3:2",
                    en: "Sample 03 // Stage design overview 3:2",
                    cat: "Prova 03 // Escenografia general 3:2",
                },
                aspectRatio: "3:2",
            },
        ],
        details: {
            summary: {
                es: "Desarrollo de contenido de prueba para Un paseo por Esment: experiencia espacial, señalética accesible y dirección visual integral del congreso.",
                en: "Test overview copy for Un paseo por Esment: spatial experience, accessible wayfinding, and holistic visual direction for the conference.",
                cat: "Desenvolupament de contingut de prova per a Un passeig per Esment: experiència espacial, senyalètica accessible i direcció visual integral del congrés.",
            },
            meta: [
                {
                    label: { es: "Cliente", en: "Client", cat: "Client" },
                    value: { es: "Esment", en: "Esment", cat: "Esment" },
                },
                {
                    label: { es: "Año", en: "Year", cat: "Any" },
                    value: { es: "2026", en: "2026", cat: "2026" },
                },
                {
                    label: { es: "Disciplina", en: "Discipline", cat: "Disciplina" },
                    value: {
                        es: "Dirección de Evento & Gráfica Espacial",
                        en: "Event Direction & Spatial Graphics",
                        cat: "Direcció d'Esdeveniment i Gràfica Espacial",
                    },
                },
                {
                    label: { es: "Entregables", en: "Deliverables", cat: "Entregables" },
                    value: {
                        es: "Señalética, acreditaciones, escenario y programa",
                        en: "Wayfinding, badges, stage graphics, schedule",
                        cat: "Senyalètica, acreditacions, escenari i programa",
                    },
                },
            ],
            blocks: [
                {
                    heading: {
                        es: "01 // Recorrido y accesibilidad",
                        en: "01 // Journey & accessibility",
                        cat: "01 // Recorregut i accessibilitat",
                    },
                    body: {
                        es: "Contenido de prueba sobre el diseño del recorrido del evento. Cada zona contó con códigos cromáticos y pictogramas de alto contraste para facilitar la orientación intuitiva de todos los asistentes durante la jornada.",
                        en: "Placeholder copy on event flow design. Each area featured color coding and high-contrast pictograms to support intuitive navigation for every attendee throughout the day.",
                        cat: "Contingut de prova sobre el disseny del recorregut de l'esdeveniment. Cada zona va comptar amb codis cromàtics i pictogrames d'alt contrast per facilitar l'orientació intuïtiva de tots els assistents durant la jornada.",
                    },
                },
                {
                    heading: {
                        es: "02 // Piezas y materiales",
                        en: "02 // Touchpoints & materials",
                        cat: "02 // Peces i materials",
                    },
                    body: {
                        es: "Contenido de prueba sobre producción de materiales. Desde totems exteriores hasta programas de mano y fondos de escenario, todo el conjunto se articuló bajo una misma familia tipográfica y modular.",
                        en: "Placeholder copy covering material production. From outdoor totems to pocket schedules and stage backdrops, every piece operated under a single modular typographic family.",
                        cat: "Contingut de prova sobre producció de materials. Des de tòtems exteriors fins a programes de mà i fons d'escenari, tot el conjunt es va articular sota una mateixa família tipogràfica i modular.",
                    },
                },
            ],
        },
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
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-4-slide-1",
                src: null,
                alt: {
                    es: "Prueba 01 // Serie de carteles 4:5",
                    en: "Sample 01 // Poster series 4:5",
                    cat: "Prova 01 // Sèrie de cartells 4:5",
                },
                aspectRatio: "4:5",
            },
            {
                id: "project-4-slide-2",
                src: null,
                alt: {
                    es: "Prueba 02 // Proceso de boceto 1:1",
                    en: "Sample 02 // Sketching process 1:1",
                    cat: "Prova 02 // Procés d'esbós 1:1",
                },
                aspectRatio: "1:1",
            },
            {
                id: "project-4-slide-3",
                src: null,
                alt: {
                    es: "Prueba 03 // Detalle expositivo 3:2",
                    en: "Sample 03 // Exhibition detail 3:2",
                    cat: "Prova 03 // Detall expositiu 3:2",
                },
                aspectRatio: "3:2",
            },
        ],
        details: {
            summary: {
                es: "Desarrollo de contenido de prueba para Finalista Art Jove: exploración tipográfica, jerarquía de cartel e impresión expositiva.",
                en: "Test overview copy for Art Jove Finalist: typographic exploration, poster hierarchy, and exhibition print production.",
                cat: "Desenvolupament de contingut de prova per a Finalista Art Jove: exploració tipogràfica, jerarquia de cartell i impressió expositiva.",
            },
            meta: [
                {
                    label: { es: "Certamen", en: "Award", cat: "Certamen" },
                    value: { es: "Art Jove Balears", en: "Art Jove Balears", cat: "Art Jove Balears" },
                },
                {
                    label: { es: "Año", en: "Year", cat: "Any" },
                    value: { es: "2024", en: "2024", cat: "2024" },
                },
                {
                    label: { es: "Disciplina", en: "Discipline", cat: "Disciplina" },
                    value: {
                        es: "Cartelería & Diseño Gráfico",
                        en: "Poster & Graphic Design",
                        cat: "Cartelleria i Disseny Gràfic",
                    },
                },
                {
                    label: { es: "Reconocimiento", en: "Recognition", cat: "Reconeixement" },
                    value: {
                        es: "Proyecto finalista expuesto",
                        en: "Exhibited finalist project",
                        cat: "Projecte finalista exposat",
                    },
                },
            ],
            blocks: [
                {
                    heading: {
                        es: "01 // Síntesis gráfica",
                        en: "01 // Graphic synthesis",
                        cat: "01 // Síntesi gràfica",
                    },
                    body: {
                        es: "Contenido de prueba sobre la composición del cartel. La pieza trabaja con tensión espacial y economía de recursos para generar lectura inmediata a distancia y detalle tipográfico en distancia corta.",
                        en: "Placeholder copy describing poster composition. The piece plays with spatial tension and graphic economy to deliver instant impact from afar alongside fine typographic detail up close.",
                        cat: "Contingut de prova sobre la composició del cartell. La peça treballa amb tensió espacial i economia de recursos per generar lectura immediata a distància i detall tipogràfic de prop.",
                    },
                },
                {
                    heading: {
                        es: "02 // Producción y muestra",
                        en: "02 // Production & exhibition",
                        cat: "02 // Producció i mostra",
                    },
                    body: {
                        es: "Contenido de prueba sobre los acabados de exposición. Preparación de artes finales, pruebas de color sobre papel mate de alto gramaje y montaje para la muestra itinerante del certamen.",
                        en: "Placeholder copy covering exhibition finishing. Prepress artwork, color proofs on heavyweight matte stock, and mounting for the competition's traveling exhibition.",
                        cat: "Contingut de prova sobre els acabats d'exposició. Preparació d'arts finals, proves de color sobre paper mat d'alt gramatge i muntatge per a la mostra itinerant del certamen.",
                    },
                },
            ],
        },
    },
];
