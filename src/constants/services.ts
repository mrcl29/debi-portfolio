import type { languages } from "@/i18n/ui";

export type LocaleKey = keyof typeof languages;
export type LocalizedText = Record<LocaleKey, string>;

export interface ServiceItem {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
}

export const services: ServiceItem[] = [
    {
        id: "service-1",
        title: {
            es: "Identidad de marca",
            en: "Brand Identity",
            cat: "Identitat de marca",
        },
        description: {
            es: "Construcción de sistemas visuales completos: logotipo, tipografía, paleta cromática y aplicaciones.",
            en: "Complete visual systems: logotype, typography, color palette, and brand applications.",
            cat: "Construcció de sistemes visuals complets: logotip, tipografia, paleta cromàtica i aplicacions.",
        },
    },
    {
        id: "service-2",
        title: {
            es: "Dirección de arte",
            en: "Art Direction",
            cat: "Direcció d'art",
        },
        description: {
            es: "Concepto visual, supervisión estética y coherencia gráfica para producciones y lanzamientos.",
            en: "Visual concept, aesthetic direction, and graphic consistency for productions and launches.",
            cat: "Concepte visual, supervisió estètica i coherència gràfica per a produccions i llançaments.",
        },
    },
    {
        id: "service-3",
        title: {
            es: "Diseño editorial",
            en: "Editorial Design",
            cat: "Disseny editorial",
        },
        description: {
            es: "Maquetación, retículas y ritmo tipográfico para publicaciones impresas, catálogos y dosieres.",
            en: "Layout, grids, and typographic rhythm for print publications, catalogs, and dossiers.",
            cat: "Maquetació, retícules i ritme tipogràfic per a publicacions impreses, catàlegs i dossiers.",
        },
    },
    {
        id: "service-4",
        title: {
            es: "Packaging",
            en: "Packaging",
            cat: "Packaging",
        },
        description: {
            es: "Diseño estructural y gráfico de envases que conectan producto, materialidad y experiencia.",
            en: "Structural and graphic packaging design connecting product, materiality, and experience.",
            cat: "Disseny estructural i gràfic d'envasos que connecten producte, materialitat i experiència.",
        },
    },
    {
        id: "service-5",
        title: {
            es: "Diseño digital",
            en: "Digital Design",
            cat: "Disseny digital",
        },
        description: {
            es: "Interfaces web claras y expresivas centradas en jerarquía, interacción y fidelidad visual.",
            en: "Clear, expressive web interfaces focused on hierarchy, interaction, and visual fidelity.",
            cat: "Interfícies web clares i expressives centrades en jerarquia, interacció i fidelitat visual.",
        },
    },
    {
        id: "service-6",
        title: {
            es: "Estrategia creativa",
            en: "Creative Strategy",
            cat: "Estratègia creativa",
        },
        description: {
            es: "Investigación, posicionamiento y territorio conceptual para dar dirección sólida a cada proyecto.",
            en: "Research, positioning, and conceptual territory to give every project a solid direction.",
            cat: "Recerca, posicionament i territori conceptual per donar una direcció sòlida a cada projecte.",
        },
    },
    {
        id: "service-7",
        title: {
            es: "Campañas",
            en: "Campaigns",
            cat: "Campanyes",
        },
        description: {
            es: "Piezas gráficas y adaptaciones multicanal pensadas para comunicar con impacto y claridad.",
            en: "Graphic assets and multichannel adaptations crafted to communicate with clarity and impact.",
            cat: "Peces gràfiques i adaptacions multicanal pensades per comunicar amb impacte i claredat.",
        },
    },
    {
        id: "service-8",
        title: {
            es: "Naming y tono",
            en: "Naming & Tone",
            cat: "Naming i to",
        },
        description: {
            es: "Definición de nombre, voz verbal y mensajes clave alineados con la personalidad de la marca.",
            en: "Brand naming, verbal voice, and key messaging aligned with the brand's personality.",
            cat: "Definició de nom, veu verbal i missatges clau alineats amb la personalitat de la marca.",
        },
    },
];
