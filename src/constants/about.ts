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
        src: "/assets/cv.jpeg",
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
            es: "Soy una diseñadora gráfica inquieta, creativa y con una curiosidad constante por descubrir, aprender y explorar nuevas posibilidades. Afronto cada proyecto como una oportunidad para crecer y aportar una mirada diferente. Disfruto construyendo conceptos sólidos, encontrando el equilibrio entre la estrategia y la creatividad, y dando forma a experiencias visuales que transmitan personalidad y significado.",
            en: "I am a curious, restless graphic designer with an ongoing drive to discover, learn, and explore new possibilities. I approach every project as an opportunity to grow and bring a fresh perspective. I enjoy building solid concepts, finding the balance between strategy and creativity, and shaping visual experiences that convey personality and meaning.",
            cat: "Sóc una dissenyadora gràfica inquieta, creativa i amb una curiositat constant per descobrir, aprendre i explorar noves possibilitats. Afronto cada projecte com una oportunitat per créixer i aportar una mirada diferent. Gaudeixo construint conceptes sòlids, trobant l'equilibri entre l'estratègia i la creativitat, i donant forma a experiències visuals que transmetin personalitat i significat.",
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
                es: "Diseñadora Gráfica Corporativa",
                en: "Corporate Graphic Designer",
                cat: "Dissenyadora Gràfica Corporativa",
            },
            startYear: "2025",
            endYear: {
                es: "Actualidad",
                en: "Present",
                cat: "Actualitat",
            },
            description: {
                es: `- Diseñadora gráfica en el departamento de Comunicación y Marketing.
- Miembro del equipo de preimpresión de Esment Impremta.
- Gestión transversal entre ambos departamentos.
- Dirección creativa, diseño y producción gráfica de eventos corporativos.
- Desarrollo de materiales de comunicación online y offline.
- Diseño, preparación y revisión de archivos, formatos y perfiles de color, para posteriormente pasarlos a impresión y manipulado.`,
                en: `- Graphic designer in the Communication and Marketing department.
- Member of the prepress team at Esment Impremta.
- Cross-functional coordination between both departments.
- Creative direction, design, and graphic production for corporate events.
- Development of online and offline communication materials.
- Design, preparation, and review of files, formats, and color profiles prior to printing and finishing.`,
                cat: `- Dissenyadora gràfica al departament de Comunicació i Màrqueting.
- Membre de l'equip de preimpressió d'Esment Impremta.
- Gestió transversal entre tots dos departaments.
- Direcció creativa, disseny i producció gràfica d'esdeveniments corporatius.
- Desenvolupament de materials de comunicació online i offline.
- Disseny, preparació i revisió d'arxius, formats i perfils de color, per passar-los posteriorment a impressió i manipulat.`,
            },
        },
        {
            id: "exp-2",
            title: {
                es: "Diseñadora Gráfica · GOB (Grup Balear d'Ornitologia i Defensa de la Naturalesa)",
                en: "Graphic Designer · GOB (Grup Balear d'Ornitologia i Defensa de la Naturalesa)",
                cat: "Dissenyadora Gràfica · GOB (Grup Balear d'Ornitologia i Defensa de la Naturalesa)",
            },
            startYear: "2023",
            endYear: "2023",
            description: {
                es: `- Diseño de piezas gráficas digitales para redes sociales y plataformas digitales.
- Creación del logotipo conmemorativo del 50 aniversario de la organización.
- Desarrollo de aplicaciones visuales para campañas de comunicación.`,
                en: `- Design of digital graphic assets for social media and digital platforms.
- Creation of the commemorative 50th anniversary logo for the organization.
- Development of visual applications for communication campaigns.`,
                cat: `- Disseny de peces gràfiques digitals per a xarxes socials i plataformes digitals.
- Creació del logotip commemoratiu del 50è aniversari de l'organització.
- Desenvolupament d'aplicacions visuals per a campanyes de comunicació.`,
            },
        },
    ],
    skillGroups: [
        {
            id: "skill-1",
            area: {
                es: "Software",
                en: "Software",
                cat: "Software",
            },
            items: [
                {
                    es: "Adobe InDesign",
                    en: "Adobe InDesign",
                    cat: "Adobe InDesign",
                },
                {
                    es: "Adobe Photoshop",
                    en: "Adobe Photoshop",
                    cat: "Adobe Photoshop",
                },
                {
                    es: "Adobe Illustrator",
                    en: "Adobe Illustrator",
                    cat: "Adobe Illustrator",
                },
                {
                    es: "Adobe Lightroom",
                    en: "Adobe Lightroom",
                    cat: "Adobe Lightroom",
                },
                {
                    es: "Adobe Premiere Pro",
                    en: "Adobe Premiere Pro",
                    cat: "Adobe Premiere Pro",
                },
            ],
        },
        {
            id: "skill-2",
            area: {
                es: "Otras Herramientas",
                en: "Other Tools",
                cat: "Altres Eines",
            },
            items: [
                {
                    es: "Figma",
                    en: "Figma",
                    cat: "Figma",
                },
                {
                    es: "Sketchup",
                    en: "Sketchup",
                    cat: "Sketchup",
                },
                {
                    es: "Adobe Dimension",
                    en: "Adobe Dimension",
                    cat: "Adobe Dimension",
                },
            ],
        },
    ],
    education: [
        {
            id: "edu-1",
            name: {
                es: "Máster en Dirección de Arte y Creatividad Audiovisual",
                en: "Master's in Art Direction and Audiovisual Creativity",
                cat: "Màster en Direcció d'Art i Creativitat Audiovisual",
            },
            institution: {
                es: "SHIFTA by ELISAVA · Barcelona",
                en: "SHIFTA by ELISAVA · Barcelona",
                cat: "SHIFTA by ELISAVA · Barcelona",
            },
            startYear: "2025",
            endYear: "2026",
        },
        {
            id: "edu-2",
            name: {
                es: "Grado en Diseño Gráfico",
                en: "Bachelor's Degree in Graphic Design",
                cat: "Grau en Disseny Gràfic",
            },
            institution: {
                es: "EASDIB · Palma",
                en: "EASDIB · Palma",
                cat: "EASDIB · Palma",
            },
            startYear: "2021",
            endYear: "2025",
        },
    ],
    awardsAndPublications: [
        {
            id: "award-1",
            title: {
                es: "Finalista · Art Jove 2024",
                en: "Finalist · Art Jove 2024",
                cat: "Finalista · Art Jove 2024",
            },
            subtitle: {
                es: "ESPECIALIDAD DISEÑO GRÁFICO // 2023",
                en: "GRAPHIC DESIGN CATEGORY // 2023",
                cat: "ESPECIALITAT DISSENY GRÀFIC // 2023",
            },
            description: {
                es: "Seleccionada como finalista del certamen. Desarrollo de la propuesta de identidad gráfica para la edición siguiente.",
                en: "Selected as a finalist in the competition. Developed the visual identity proposal for the following edition.",
                cat: "Seleccionada com a finalista del certamen. Desenvolupament de la proposta d'identitat gràfica per a l'edició següent.",
            },
        },
        {
            id: "award-2",
            title: {
                es: "Ilustradora · Toponímia de sa Bastida i la seva contrada",
                en: "Illustrator · Toponímia de sa Bastida i la seva contrada",
                cat: "Il·lustradora · Toponímia de sa Bastida i la seva contrada",
            },
            subtitle: {
                es: "2023",
                en: "2023",
                cat: "2023",
            },
            description: {
                es: "Realización de ilustraciones de paisajes y lugares representativos para la publicación.",
                en: "Created illustrations of landscapes and emblematic places for the publication.",
                cat: "Realització d'il·lustracions de paisatges i indrets representatius per a la publicació.",
            },
        },
    ],
    otherProjectGroups: [
        {
            id: "other-1",
            area: {
                es: "Behance",
                en: "Behance",
                cat: "Behance",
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
    ],
};
