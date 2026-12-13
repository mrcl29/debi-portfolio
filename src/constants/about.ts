import type { ImageMetadata } from "astro";
import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;
export type LocalizedValue = string | LocalizedText;

export function resolveLocalizedText(
    value: LocalizedValue,
    locale: LocaleKey,
): string {
    return typeof value === "string" ? value : value[locale];
}

export interface AboutPhoto {
    src?: ImageMetadata | string;
    alt: LocalizedText;
}

export interface WorkExperienceItem {
    id: string;
    title: LocalizedText;
    startYear: string;
    endYear: LocalizedValue;
    description: LocalizedText;
}

export interface SkillGroup {
    id: string;
    area: LocalizedText;
    items: LocalizedText[];
}

export interface EducationItem {
    id: string;
    name: LocalizedText;
    institution: LocalizedText;
    startYear: string;
    endYear: LocalizedValue;
}

export interface AwardPublicationItem {
    id: string;
    title: LocalizedText;
    subtitle?: LocalizedText;
    description: LocalizedText;
}

export interface OtherProjectLink {
    id: string;
    title: LocalizedText;
    href: string;
}

export interface OtherProjectGroup {
    id: string;
    area: LocalizedText;
    projects: OtherProjectLink[];
}

export interface AboutPageContent {
    photo: AboutPhoto;
    intro: {
        greeting: LocalizedText;
        description: LocalizedText;
    };
    sectionTitles: {
        experience: LocalizedText;
        skills: LocalizedText;
        education: LocalizedText;
        awards: LocalizedText;
        otherProjects: LocalizedText;
    };
    experiences: WorkExperienceItem[];
    skillGroups: SkillGroup[];
    education: EducationItem[];
    awardsAndPublications: AwardPublicationItem[];
    otherProjectGroups: OtherProjectGroup[];
}

export const aboutContent: AboutPageContent = {
    photo: {
        src: undefined,
        alt: {
            es: "Retrato de Debora Milenova",
            en: "Portrait of Debora Milenova",
            cat: "Retrat de Debora Milenova",
        },
    },
    intro: {
        greeting: {
            es: "¡Hola!",
            en: "Hello!",
            cat: "Hola!",
        },
        description: {
            es: "Soy Debora Milenova, diseñadora gráfica y directora de arte.\nTrabajo entre identidad visual, diseño editorial y dirección creativa para construir proyectos con criterio, claridad conceptual y sensibilidad estética.",
            en: "I am Debora Milenova, a graphic designer and art director.\nI work across visual identity, editorial design, and creative direction to craft projects with clarity, purpose, and aesthetic sensitivity.",
            cat: "Sóc Debora Milenova, dissenyadora gràfica i directora d'art.\nTreballo entre identitat visual, disseny editorial i direcció creativa per construir projectes amb criteri, claredat conceptual i sensibilitat estètica.",
        },
    },
    sectionTitles: {
        experience: {
            es: "EXPERIENCIA LABORAL",
            en: "WORK EXPERIENCE",
            cat: "EXPERIÈNCIA LABORAL",
        },
        skills: {
            es: "HABILIDADES",
            en: "SKILLS",
            cat: "HABILITATS",
        },
        education: {
            es: "FORMACIONES",
            en: "EDUCATION",
            cat: "FORMACIONS",
        },
        awards: {
            es: "PREMIOS Y PUBLICACIONES",
            en: "AWARDS & PUBLICATIONS",
            cat: "PREMIS I PUBLICACIONS",
        },
        otherProjects: {
            es: "OTROS PROYECTOS",
            en: "OTHER PROJECTS",
            cat: "ALTRES PROJECTES",
        },
    },
    experiences: [
        {
            id: "exp-1",
            title: {
                es: "Directora de Arte Freelance",
                en: "Freelance Art Director",
                cat: "Directora d'Art Freelance",
            },
            startYear: "2023",
            endYear: {
                es: "Actualidad",
                en: "Present",
                cat: "Actualitat",
            },
            description: {
                es: "Desarrollo de identidades visuales, dirección creativa para eventos culturales y diseño editorial para estudios, instituciones y marcas independientes.",
                en: "Development of visual identities, creative direction for cultural events, and editorial design for studios, institutions, and independent brands.",
                cat: "Desenvolupament d'identitats visuals, direcció creativa per a esdeveniments culturals i disseny editorial per a estudis, institucions i marques independents.",
            },
        },
        {
            id: "exp-2",
            title: {
                es: "Diseñadora Gráfica — Estudio Editorial",
                en: "Graphic Designer — Editorial Studio",
                cat: "Dissenyadora Gràfica — Estudi Editorial",
            },
            startYear: "2021",
            endYear: "2023",
            description: {
                es: "Maquetación de publicaciones impresas, sistemas tipográficos, catálogos expositivos y supervisión de producción gráfica.",
                en: "Layout of print publications, typographic systems, exhibition catalogs, and print production supervision.",
                cat: "Maquetació de publicacions impreses, sistemes tipogràfics, catàlegs expositius i supervisió de producció gràfica.",
            },
        },
        {
            id: "exp-3",
            title: {
                es: "Diseñadora Junior — Agencia Creativa",
                en: "Junior Designer — Creative Agency",
                cat: "Dissenyadora Júnior — Agència Creativa",
            },
            startYear: "2019",
            endYear: "2021",
            description: {
                es: "Apoyo en campañas de comunicación visual, diseño de piezas digitales, adaptaciones de identidad y preparación de artes finales.",
                en: "Support in visual communication campaigns, digital asset design, identity adaptations, and artwork preparation.",
                cat: "Suport en campanyes de comunicació visual, disseny de peces digitals, adaptacions d'identitat i preparació d'arts finals.",
            },
        },
    ],
    skillGroups: [
        {
            id: "skill-1",
            area: {
                es: "Diseño Gráfico y Editorial",
                en: "Graphic & Editorial Design",
                cat: "Disseny Gràfic i Editorial",
            },
            items: [
                {
                    es: "Identidad visual y sistemas de marca",
                    en: "Visual identity and brand systems",
                    cat: "Identitat visual i sistemes de marca",
                },
                {
                    es: "Diseño editorial, retículas y maquetación",
                    en: "Editorial design, grids, and layout",
                    cat: "Disseny editorial, retícules i maquetació",
                },
                {
                    es: "Tipografía y jerarquía visual",
                    en: "Typography and visual hierarchy",
                    cat: "Tipografia i jerarquia visual",
                },
                {
                    es: "Preimpresión y acabados de producción",
                    en: "Prepress and print production finishes",
                    cat: "Preimpressió i acabats de producció",
                },
            ],
        },
        {
            id: "skill-2",
            area: {
                es: "Dirección de Arte y Estrategia",
                en: "Art Direction & Strategy",
                cat: "Direcció d'Art i Estratègia",
            },
            items: [
                {
                    es: "Conceptualización y narrativa de marca",
                    en: "Brand conceptualization and storytelling",
                    cat: "Conceptualització i narrativa de marca",
                },
                {
                    es: "Dirección de sesiones fotográficas",
                    en: "Photo shoot direction",
                    cat: "Direcció de sessions fotogràfiques",
                },
                {
                    es: "Señalética e identidad espacial para eventos",
                    en: "Wayfinding and spatial identity for events",
                    cat: "Senyalètica i identitat espacial per a esdeveniments",
                },
            ],
        },
        {
            id: "skill-3",
            area: {
                es: "Herramientas",
                en: "Tools",
                cat: "Eines",
            },
            items: [
                {
                    es: "Adobe InDesign, Illustrator y Photoshop",
                    en: "Adobe InDesign, Illustrator, and Photoshop",
                    cat: "Adobe InDesign, Illustrator i Photoshop",
                },
                {
                    es: "Figma para sistemas digitales y prototipado",
                    en: "Figma for digital systems and prototyping",
                    cat: "Figma per a sistemes digitals i prototipatge",
                },
                {
                    es: "After Effects y bases de motion gráfico",
                    en: "After Effects and motion design fundamentals",
                    cat: "After Effects i bases de motion gràfic",
                },
            ],
        },
    ],
    education: [
        {
            id: "edu-1",
            name: {
                es: "Máster en Dirección de Arte y Diseño Editorial",
                en: "Master's in Art Direction & Editorial Design",
                cat: "Màster en Direcció d'Art i Disseny Editorial",
            },
            institution: {
                es: "Escola d'Art i Disseny",
                en: "School of Art and Design",
                cat: "Escola d'Art i Disseny",
            },
            startYear: "2022",
            endYear: "2023",
        },
        {
            id: "edu-2",
            name: {
                es: "Grado en Diseño Gráfico",
                en: "Bachelor's Degree in Graphic Design",
                cat: "Grau en Disseny Gràfic",
            },
            institution: {
                es: "Universitat de les Illes Balears",
                en: "University of the Balearic Islands",
                cat: "Universitat de les Illes Balears",
            },
            startYear: "2018",
            endYear: "2022",
        },
        {
            id: "edu-3",
            name: {
                es: "Especialización en Tipografía Contemporánea",
                en: "Specialization in Contemporary Typography",
                cat: "Especialització en Tipografia Contemporània",
            },
            institution: {
                es: "Workshop Intensivo",
                en: "Intensive Workshop",
                cat: "Workshop Intensiu",
            },
            startYear: "2021",
            endYear: "2021",
        },
    ],
    awardsAndPublications: [
        {
            id: "award-1",
            title: {
                es: "Selección Art Jove — Diseño Gráfico",
                en: "Art Jove Selection — Graphic Design",
                cat: "Selecció Art Jove — Disseny Gràfic",
            },
            subtitle: {
                es: "Institut Balear de la Joventut",
                en: "Balearic Youth Institute",
                cat: "Institut Balear de la Joventut",
            },
            description: {
                es: "Proyecto seleccionado dentro del certamen joven de creación visual contemporánea y expuesto en muestra colectiva.",
                en: "Project selected in the regional contemporary visual creation competition and exhibited in a group show.",
                cat: "Projecte seleccionat dins el certamen jove de creació visual contemporània i exposat en mostra col·lectiva.",
            },
        },
        {
            id: "award-2",
            title: {
                es: "Publicación en Anuario de Diseño",
                en: "Design Yearbook Feature",
                cat: "Publicació a l'Anuari de Disseny",
            },
            subtitle: {
                es: "Categoría Identidad y Editorial",
                en: "Identity & Editorial Category",
                cat: "Categoria Identitat i Editorial",
            },
            description: {
                es: "Reseña dedicada a la pieza editorial The Pyrenees Issue por su tratamiento tipográfico y ritmo visual.",
                en: "Feature dedicated to The Pyrenees Issue editorial piece for its typographic treatment and visual rhythm.",
                cat: "Ressenya dedicada a la peça editorial The Pyrenees Issue pel seu tractament tipogràfic i ritme visual.",
            },
        },
        {
            id: "award-3",
            title: {
                es: "Mención Especial — Packaging Sostenible",
                en: "Special Mention — Sustainable Packaging",
                cat: "Menció Especial — Packaging Sostenible",
            },
            description: {
                es: "Reconocimiento a la optimización de materiales y claridad comunicativa en envases de tirada reducida.",
                en: "Recognition for material optimization and communicative clarity in small-batch packaging.",
                cat: "Reconeixement a l'optimització de materials i claredat comunicativa en envasos de tiratge reduït.",
            },
        },
    ],
    otherProjectGroups: [
        {
            id: "other-1",
            area: {
                es: "Publicaciones e Investigación",
                en: "Publications & Research",
                cat: "Publicacions i Recerca",
            },
            projects: [
                {
                    id: "op-1",
                    title: {
                        es: "Archivo tipográfico urbano",
                        en: "Urban Typographic Archive",
                        cat: "Arxiu tipogràfic urbà",
                    },
                    href: "https://www.behance.net/",
                },
                {
                    id: "op-2",
                    title: {
                        es: "Cuaderno de retículas experimentales",
                        en: "Experimental Grid Notebook",
                        cat: "Quadern de retícules experimentals",
                    },
                    href: "https://www.instagram.com/",
                },
            ],
        },
        {
            id: "other-2",
            area: {
                es: "Colaboraciones Culturales",
                en: "Cultural Collaborations",
                cat: "Col·laboracions Culturals",
            },
            projects: [
                {
                    id: "op-3",
                    title: {
                        es: "Ciclo de cine independiente",
                        en: "Independent Film Series",
                        cat: "Cicle de cinema independent",
                    },
                    href: "https://www.behance.net/",
                },
                {
                    id: "op-4",
                    title: {
                        es: "Fanzine colectivo de fotografía analógica",
                        en: "Collective Analog Photography Zine",
                        cat: "Fanzine col·lectiu de fotografia analògica",
                    },
                    href: "https://www.instagram.com/",
                },
            ],
        },
    ],
};
