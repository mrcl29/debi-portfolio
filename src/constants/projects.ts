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

export type ProjectWideAspectRatio = "3:2" | "16:9";

export interface ProjectDetailImage {
    src: ImageMetadata | string | null;
    alt: LocalizedText;
}

export interface ProjectWideDetailImage extends ProjectDetailImage {
    aspectRatio: ProjectWideAspectRatio;
}

export interface ProjectDetails {
    intro: {
        title: LocalizedText;
        paragraph: LocalizedText;
        image: ProjectDetailImage;
    };
    story: {
        image: ProjectDetailImage;
        paragraph: LocalizedText;
    };
    closingImage: ProjectWideDetailImage;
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
            en: "The Pyrenees Issue // Art Direction",
            cat: "The Pyrenees Issue // Direcció d'Art",
        },
        overline: {
            es: "Editorial de moda // Dirección Artística · 2026 · The Pyrinees Issue",
            en: "Fashion Editorial // Art Direction · 2026 · The Pyrenees Issue",
            cat: "Editorial de moda // Direcció Artística · 2026 · The Pyrenees Issue",
        },
        title: {
            es: "THE PYRENEES ISSUE",
            en: "THE PYRENEES ISSUE",
            cat: "THE PYRENEES ISSUE",
        },
        subtitle: {
            es: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            en: "The mountain did not change. The eyes looking at it did.",
            cat: "La muntanya no va canviar. Van canviar els ulls que la miraven.",
        },
        description: {
            es: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            en: "Fashion editorial inspired by the visual identity of Herdes and the social and cultural transformation of 1980s Spain. Set in the Pyrenees as its main stage, the project explores the duality between those who inhabit the territory and those who discover it, building a visual narrative where landscape, style, and identity converse through two contrasting yet complementary perspectives.",
            cat: "Editorial de moda inspirada en la identitat visual d'Herdes i en la transformació social i cultural de l'Espanya dels anys 80. A través dels Pirineus com a escenari principal, el projecte explora la dualitat entre qui habita el territori i qui el descobreix, construint una narrativa visual on paisatge, estil i identitat dialoguen des de dues mirades oposades però complementàries.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "View project",
            cat: "Veure projecte",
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
                aspectRatio: "3:2",
            },
            {
                id: "project-1-slide-2",
                src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_3.png",
                alt: {
                    es: "The Pyrenees Issue — Maquetación y portada editorial",
                    en: "The Pyrenees Issue — Editorial layout and cover",
                    cat: "The Pyrenees Issue — Maquetació i portada editorial",
                },
                aspectRatio: "3:2",
            },
            // {
            //     id: "project-1-slide-3",
            //     src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_4.png",
            //     alt: {
            //         es: "The Pyrenees Issue — Maquetación y portada editorial",
            //         en: "The Pyrenees Issue — Maquetación y portada editorial",
            //         cat: "The Pyrenees Issue — Maquetación y portada editorial",
            //     },
            //     aspectRatio: "3:2",
            // },
        ],
        details: {
            intro: {
                title: {
                    es: "THE PYRENEES ISSUE",
                    en: "THE PYRENEES ISSUE",
                    cat: "THE PYRENEES ISSUE",
                },
                paragraph: {
                    es: "Editorial de moda y dirección artística inspirada en la identidad visual de la revista Hedes y en la transformación social y cultural que vivió España durante los años 80. El proyecto toma los Pirineos como escenario principal para construir una narrativa visual que dialoga entre tradición y cambio, explorando cómo un mismo paisaje puede adquirir significados distintos según la mirada de quien lo habita o de quien lo descubre por primera vez.",
                    en: "Fashion editorial and art direction inspired by the visual identity of Hedes magazine and the social and cultural transformation Spain experienced during the 1980s. Taking the Pyrenees as its main setting, the project builds a visual narrative oscillating between tradition and change, exploring how the same landscape takes on different meanings depending on whether it is seen by those who inhabit it or those discovering it for the first time.",
                    cat: "Editorial de moda i direcció artística inspirada en la identitat visual de la revista Hedes i en la transformació social i cultural que va viure Espanya durant els anys 80. El projecte pren els Pirineus com a escenari principal per construir una narrativa visual que dialoga entre tradició i canvi, explorant com un mateix paisatge pot adquirir significats diferents segons la mirada de qui l'habita o de qui el descobreix per primera vegada.",
                },
                image: {
                    src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_5.png",
                    alt: {
                        es: "The Pyrenees Issue — Imagen vertical 4:5 (prueba 01)",
                        en: "The Pyrenees Issue — Vertical 4:5 image (sample 01)",
                        cat: "The Pyrenees Issue — Imatge vertical 4:5 (prova 01)",
                    },
                },
            },
            story: {
                image: {
                    src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_6.png",
                    alt: {
                        es: "The Pyrenees Issue — Imagen vertical 4:5 (prueba 02)",
                        en: "The Pyrenees Issue — Vertical 4:5 image (sample 02)",
                        cat: "The Pyrenees Issue — Imatge vertical 4:5 (prova 02)",
                    },
                },
                paragraph: {
                    es: `El proceso comenzó con una fase de investigación centrada en el lenguaje gráfico y editorial de la prensa cultural de la época, así como en los cambios sociales que marcaron la transición. A partir de este análisis surgió el concepto “La montaña no cambió. Cambiaron los ojos que la miraban”, una idea que sirvió como punto de partida para desarrollar toda la propuesta creativa.
                    
                    La dirección artística se construyó alrededor de esta dualidad, definiendo dos perfiles narrativos opuestos pero complementarios: el habitante local, profundamente vinculado al territorio, y el visitante que lo observa desde una perspectiva nueva y fascinada.Esta tensión conceptual se trasladó al estilismo, la selección de localizaciones, la composición fotográfica y el diseño editorial, generando un relato visual coherente y lleno de contrastes.
                    
                    El resultado es una editorial que combina moda, paisaje y narrativa visual para reflexionar sobre la identidad, la percepción y la evolución cultural, transformando los Pirineos en un escenario donde pasado y presente conviven a través de la imagen.`,
                    en: `The process began with a research phase focused on the graphic and editorial language of the cultural press of the era, as well as the social shifts that defined Spain's transition. From this analysis emerged the concept "The mountain did not change. The eyes looking at it did", an idea that served as the starting point for the entire creative proposal.

Art direction was built around this duality, defining two contrasting yet complementary narrative profiles: the local resident, deeply rooted in the territory, and the visitor observing it from a fresh, fascinated perspective. This conceptual tension guided styling, location scouting, photographic composition, and editorial layout, producing a cohesive visual story rich in contrast.

The result is an editorial that blends fashion, landscape, and visual storytelling to reflect on identity, perception, and cultural evolution, turning the Pyrenees into a stage where past and present coexist through imagery.`,
                    cat: `El procés va començar amb una fase de recerca centrada en el llenguatge gràfic i editorial de la premsa cultural de l'època, així com en els canvis socials que van marcar la transició. A partir d'aquesta anàlisi va sorgir el concepte «La muntanya no va canviar. Van canviar els ulls que la miraven», una idea que va servir de punt de partida per desenvolupar tota la proposta creativa.

La direcció artística es va construir al voltant d'aquesta dualitat, definint dos perfils narratius oposats però complementaris: l'habitant local, profundament vinculat al territori, i el visitant que l'observa des d'una perspectiva nova i fascinada. Aquesta tensió conceptual es va traslladar a l'estilisme, la selecció de localitzacions, la composició fotogràfica i el disseny editorial, generant un relat visual coherent i ple de contrastos.

El resultat és una editorial que combina moda, paisatge i narrativa visual per reflexionar sobre la identitat, la percepció i l'evolució cultural, transformant els Pirineus en un escenari on passat i present conviuen a través de la imatge.`,
                },
            },
            closingImage: {
                src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_7.png",
                alt: {
                    es: "The Pyrenees Issue — Cierre panorámico 16:9",
                    en: "The Pyrenees Issue — Panoramic closing 16:9",
                    cat: "The Pyrenees Issue — Tancament panoràmic 16:9",
                },
                aspectRatio: "16:9",
            },
        },
    },
    {
        id: "project-2",
        image: "/assets/projects/esment_escola_profesional/esment_escola_profesional.png",
        imageAlt: {
            es: "Conectar con la nueva generación // Branding",
            en: "Connecting with the New Generation // Branding",
            cat: "Connectar amb la nova generació // Branding",
        },
        caption: {
            es: "Conectar con la nueva generación // Branding",
            en: "Connecting with the New Generation // Branding",
            cat: "Connectar amb la nova generació // Branding",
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
            en: "Connecting with the New Generation.",
            cat: "Connectar amb la nova Generació.",
        },
        description: {
            es: "Rediseño integral de la identidad visual de la escuela con el objetivo de acercarla a un público joven, reforzar su personalidad de marca y mejorar su conexión con el entorno.A través de un lenguaje gráfico contemporáneo, accesible y dinámico, el proyecto moderniza la comunicación de la institución sin perder su esencia educativa.",
            en: "Comprehensive redesign of the school's visual identity aimed at bringing it closer to a younger audience, strengthening its brand personality, and improving its connection with the community. Through a contemporary, accessible, and dynamic graphic language, the project modernizes the institution's communication without losing its educational essence.",
            cat: "Redisseny integral de la identitat visual de l'escola amb l'objectiu d'apropar-la a un públic jove, reforçar-ne la personalitat de marca i millorar-ne la connexió amb l'entorn. A través d'un llenguatge gràfic contemporani, accessible i dinàmic, el projecte modernitza la comunicació de la institució sense perdre la seva essència educativa.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "View project",
            cat: "Veure projecte",
        },
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-2-slide-1",
                src: "/assets/projects/esment_escola_profesional/esment_escola_profesional_2.png",
                alt: {
                    es: "Prueba 01 // Sistema tipográfico 4:5",
                    en: "Sample 01 // Typographic system 4:5",
                    cat: "Prova 01 // Sistema tipogràfic 4:5",
                },
                aspectRatio: "3:2",
            },
            {
                id: "project-2-slide-2",
                src: "/assets/projects/esment_escola_profesional/esment_escola_profesional_3.png",
                alt: {
                    es: "Prueba 02 // Aplicaciones sociales 1:1",
                    en: "Sample 02 // Social applications 1:1",
                    cat: "Prova 02 // Aplicacions socials 1:1",
                },
                aspectRatio: "3:2",
            },
        ],
        details: {
            intro: {
                title: {
                    es: "Esment Escola Professional",
                    en: "Esment Escola Professional",
                    cat: "Esment Escola Professional",
                },
                paragraph: {
                    es: "Conectar con la nueva Generación. Rediseño integral de la identidad visual, con el objetivo de acercar la escuela a un público joven y mejorar su conexión con su entorno.",
                    en: "Connecting with the New Generation. A comprehensive visual identity redesign aimed at bringing the school closer to a younger audience and strengthening its connection with the surrounding community.",
                    cat: "Connectar amb la nova Generació. Redisseny integral de la identitat visual, amb l'objectiu d'apropar l'escola a un públic jove i millorar-ne la connexió amb l'entorn.",
                },
                image: {
                    src: "/assets/projects/esment_escola_profesional/esment_escola_profesional_4.png",
                    alt: {
                        es: "Esment Escola Professional — Imagen vertical 4:5 (prueba 01)",
                        en: "Esment Escola Professional — Vertical 4:5 image (sample 01)",
                        cat: "Esment Escola Professional — Imatge vertical 4:5 (prova 01)",
                    },
                },
            },
            story: {
                image: {
                    src: "/assets/projects/esment_escola_profesional/esment_escola_profesional_5.png",
                    alt: {
                        es: "Esment Escola Professional — Imagen vertical 4:5 (prueba 02)",
                        en: "Esment Escola Professional — Vertical 4:5 image (sample 02)",
                        cat: "Esment Escola Professional — Imatge vertical 4:5 (prova 02)",
                    },
                },
                paragraph: {
                    es: `Esment Escola Professional es un centro de formación de Esment que ofrece programas formativos orientados a la inserción laboral, dirigidos tanto a jóvenes como a personas con discapacidad intelectual, personas en situación de vulnerabilidad y otros perfiles que buscan mejorar sus oportunidades profesionales.
                    
                    Este proyecto plantea un rediseño integral de su identidad visual y comunicación, con el objetivo de acercar la escuela a un público más joven y hacer más visible su propuesta formativa, sin perder los valores de inclusión, igualdad y diversidad que forman parte de su esencia.
                    
                    La propuesta desarrolla un nuevo sistema de identidad(logotipo, color, tipografía, iconografía, patrones y aplicaciones físicas y digitales) construido bajo una idea central: utilizar el diseño como herramienta de inclusión y transformación social, creando una comunicación más cercana, accesible y representativa de las personas a las que se dirige.`,
                    en: `Esment Escola Professional is a training center run by Esment offering vocational programs focused on job placement, tailored for young people, individuals with intellectual disabilities, people in vulnerable situations, and other profiles seeking to improve their career opportunities.

This project proposes a complete redesign of its visual identity and communication to attract a younger audience and give greater visibility to its educational programs, while staying true to the values of inclusion, equality, and diversity at its core.

The proposal develops a new identity system (logo, color palette, typography, iconography, patterns, and both physical and digital applications) built around one central idea: using design as a tool for inclusion and social transformation, creating warmer, more accessible communication that reflects the people it serves.`,
                    cat: `Esment Escola Professional és un centre de formació d'Esment que ofereix programes formatius orientats a la inserció laboral, adreçats tant a joves com a persones amb discapacitat intel·lectual, persones en situació de vulnerabilitat i altres perfils que cerquen millorar les seves oportunitats professionals.

Aquest projecte planteja un redisseny integral de la seva identitat visual i comunicació, amb l'objectiu d'apropar l'escola a un públic més jove i fer més visible la seva proposta formativa, sense perdre els valors d'inclusió, igualtat i diversitat que formen part de la seva essència.

La proposta desenvolupa un nou sistema d'identitat (logotip, color, tipografia, iconografia, patrons i aplicacions físiques i digitals) construït sota una idea central: utilitzar el disseny com a eina d'inclusió i transformació social, creant una comunicació més propera, accessible i representativa de les persones a qui s'adreça.`,
                },
            },
            closingImage: {
                src: "/assets/projects/esment_escola_profesional/esment_escola_profesional.png",
                alt: {
                    es: "Esment Escola Professional — Cierre editorial 3:2",
                    en: "Esment Escola Professional — Editorial closing 3:2",
                    cat: "Esment Escola Professional — Tancament editorial 3:2",
                },
                aspectRatio: "3:2",
            },
        },
    },
    {
        id: "project-3",
        image: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella.jpg",
        imageAlt: {
            es: "Un paseo por Esment // Dirección de un Evento",
            en: "A Walk Through Esment // Event Direction",
            cat: "Un passeig per Esment // Direcció d'un Esdeveniment",
        },
        caption: {
            es: "Un paseo por Esment // Dirección de un Evento",
            en: "A Walk Through Esment // Event Direction",
            cat: "Un passeig per Esment // Direcció d'un Esdeveniment",
        },
        overline: {
            es: "Dirección de un Evento · 2026 · Un paseo por Esment",
            en: "Event Direction · 2026 · Un paseo por Esment",
            cat: "Direcció d'un Esdeveniment · 2026 · Un paseo por Esment",
        },
        title: {
            es: "UN PASEO POR ESMENT",
            en: "UN PASEO POR ESMENT",
            cat: "UN PASEO POR ESMENT",
        },
        subtitle: {
            es: "Congreso anual corporativo.",
            en: "Annual corporate conference.",
            cat: "Congrés anual corporatiu.",
        },
        description: {
            es: "Evento anual que reúne a usuarios, familias, profesionales y colaboradores de Esment en una jornada de actividades, talleres y encuentros centrados en la inclusión y la comunidad.Para esta edición se desarrolló una identidad visual propia inspirada en los espacios del evento, aplicada a soportes físicos y digitales, creando una experiencia coherente, accesible y cercana en todos los puntos de contacto.",
            en: "Annual event bringing together Esment participants, families, professionals, and partners for a day of activities, workshops, and gatherings focused on inclusion and community. For this edition, a bespoke visual identity inspired by the venue spaces was created and applied across physical and digital touchpoints, shaping a cohesive, accessible, and welcoming experience throughout.",
            cat: "Esdeveniment anual que reuneix usuaris, famílies, professionals i col·laboradors d'Esment en una jornada d'activitats, tallers i trobades centrades en la inclusió i la comunitat. Per a aquesta edició es va desenvolupar una identitat visual pròpia inspirada en els espais de l'esdeveniment, aplicada a suports físics i digitals, creant una experiència coherent, accessible i propera en tots els punts de contacte.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "View project",
            cat: "Veure projecte",
        },
        closeLabel: defaultCloseLabel,
        href: "#projects",
        gallery: [
            {
                id: "project-3-slide-1",
                src: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella_2.jpg",
                alt: {
                    es: "Prueba 01 // Cartelería direccional 4:5",
                    en: "Sample 01 // Directional signage 4:5",
                    cat: "Prova 01 // Cartelleria direccional 4:5",
                },
                aspectRatio: "1:1",
            },
            {
                id: "project-3-slide-2",
                src: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella_3.jpg",
                alt: {
                    es: "Prueba 02 // Acreditaciones y gráfica 1:1",
                    en: "Sample 02 // Badges & event graphics 1:1",
                    cat: "Prova 02 // Acreditacions i gràfica 1:1",
                },
                aspectRatio: "3:2",
            },
        ],
        details: {
            intro: {
                title: {
                    es: "Espacios que invitan a estar",
                    en: "Spaces made to welcome",
                    cat: "Espais que conviden a ser-hi",
                },
                paragraph: {
                    es: "Diseño y desarrollo de la identidad visual de la III edición de ¿Cuál es tu huella? Iniciativas y empresas que aportan valor, un encuentro creado para dar visibilidad a proyectos, profesionales y organizaciones comprometidas con la generación de un impacto positivo en la sociedad. El reto consistió en construir una comunicación capaz de transmitir los valores del evento de una forma cercana, inclusiva e inspiradora, conectando con perfiles muy diversos sin perder coherencia visual.",
                    en: "Design and development of the visual identity for the 3rd edition of ¿Cuál es tu huella? Iniciativas y empresas que aportan valor, a gathering created to spotlight projects, professionals, and organizations committed to generating a positive impact on society. The challenge was to craft communication capable of conveying the event's values in a warm, inclusive, and inspiring way, connecting with diverse audiences without sacrificing visual coherence.",
                    cat: "Disseny i desenvolupament de la identitat visual de la III edició de ¿Cuál es tu huella? Iniciativas y empresas que aportan valor, una trobada creada per donar visibilitat a projectes, professionals i organitzacions compromeses amb la generació d'un impacte positiu a la societat. El repte va consistir a construir una comunicació capaç de transmetre els valors de l'esdeveniment d'una manera propera, inclusiva i inspiradora, connectant amb perfils molt diversos sense perdre coherència visual.",
                },
                image: {
                    src: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella_4.jpg",
                    alt: {
                        es: "Un paseo por Esment — Imagen vertical 4:5 (prueba 01)",
                        en: "Un paseo por Esment — Vertical 4:5 image (sample 01)",
                        cat: "Un paseo por Esment — Imatge vertical 4:5 (prova 01)",
                    },
                },
            },
            story: {
                image: {
                    src: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella_5.jpg",
                    alt: {
                        es: "Un paseo por Esment — Imagen vertical 4:5 (prueba 02)",
                        en: "Un paseo por Esment — Vertical 4:5 image (sample 02)",
                        cat: "Un paseo por Esment — Imatge vertical 4:5 (prova 02)",
                    },
                },
                paragraph: {
                    es: `El proceso comenzó con una fase de análisis de los objetivos del encuentro, su público y los mensajes clave que debían comunicarse. A partir de esta investigación se desarrolló una identidad gráfica basada en conceptos como la huella, la contribución colectiva y la capacidad de generar cambios positivos desde diferentes ámbitos profesionales y empresariales. La propuesta apostó por un lenguaje visual accesible, claro y adaptable, poniendo especial atención en la legibilidad, la jerarquía de la información y la inclusión.
                    
                    La identidad se construyó para reflejar valores como la inspiración, el compromiso, la innovación y la responsabilidad social, utilizando recursos gráficos capaces de transmitir dinamismo y cercanía sin perder profesionalidad.Una vez definida la línea visual, se desarrolló un sistema gráfico versátil que permitió mantener la coherencia de la comunicación en todos los soportes.
                    
                    El proyecto incluyó la aplicación de la identidad en múltiples formatos, tanto digitales como físicos: materiales promocionales, piezas para redes sociales, elementos expositivos, señalética, acreditaciones y recursos de apoyo para el evento.El resultado fue una comunicación visual sólida y reconocible que contribuyó a reforzar la visibilidad del encuentro y a poner en valor las iniciativas y proyectos participantes.`,
                    en: `The process began with an analysis of the event's objectives, target audience, and key messages. From this research, a visual identity was developed around concepts such as footprint, collective contribution, and the ability to drive positive change across diverse professional and business fields. The proposal embraced an accessible, clear, and adaptable visual language, paying special attention to legibility, information hierarchy, and inclusion.

The identity was crafted to reflect values like inspiration, commitment, innovation, and social responsibility, using graphic resources that convey energy and warmth without losing professionalism. Once the visual direction was defined, a versatile graphic system ensured communication consistency across every medium.

The project encompassed applying the identity across multiple digital and physical formats: promotional materials, social media assets, exhibition pieces, wayfinding signage, badges, and event support resources. The outcome was a solid, recognizable visual communication that helped amplify the gathering's visibility and highlight the participating initiatives and projects.`,
                    cat: `El procés va començar amb una fase d'anàlisi dels objectius de la trobada, el seu públic i els missatges clau que s'havien de comunicar. A partir d'aquesta recerca es va desenvolupar una identitat gràfica basada en conceptes com la petjada, la contribució col·lectiva i la capacitat de generar canvis positius des de diferents àmbits professionals i empresarials. La proposta va apostar per un llenguatge visual accessible, clar i adaptable, posant una atenció especial en la llegibilitat, la jerarquia de la informació i la inclusió.

La identitat es va construir per reflectir valors com la inspiració, el compromís, la innovació i la responsabilitat social, utilitzant recursos gràfics capaços de transmetre dinamisme i proximitat sense perdre professionalitat. Un cop definida la línia visual, es va desenvolupar un sistema gràfic versàtil que va permetre mantenir la coherència de la comunicació en tots els suports.

El projecte va incloure l'aplicació de la identitat en múltiples formats, tant digitals com físics: materials promocionals, peces per a xarxes socials, elements expositius, senyalètica, acreditacions i recursos de suport per a l'esdeveniment. El resultat va ser una comunicació visual sòlida i reconeixible que va contribuir a reforçar la visibilitat de la trobada i a posar en valor les iniciatives i projectes participants.`,
                },
            },
            closingImage: {
                src: "/assets/projects/cual_es_tu_huella/cual_es_tu_huella.jpg",
                alt: {
                    es: "Un paseo por Esment — Cierre panorámico 16:9",
                    en: "Un paseo por Esment — Panoramic closing 16:9",
                    cat: "Un paseo por Esment — Tancament panoràmic 16:9",
                },
                aspectRatio: "16:9",
            },
        },
    },
    {
        id: "project-4",
        image: "/assets/projects/art_jove/art_jove.jpg",
        imageAlt: {
            es: "Revista Umbral · imagen principal",
            en: "Revista Umbral · Main Image",
            cat: "Revista Umbral · Imatge principal",
        },
        caption: {
            es: "Revista Umbral · imagen principal",
            en: "Revista Umbral · Main Image",
            cat: "Revista Umbral · Imatge principal",
        },
        overline: {
            es: "Cartelería · 2024 · Concurso Art Jove (Diseño gráfico)",
            en: "Poster Design · 2024 · Art Jove Competition (Graphic Design)",
            cat: "Cartelleria · 2024 · Certamen Art Jove (Disseny gràfic)",
        },
        title: {
            es: "FINALISTA  // ART JOVE",
            en: "FINALIST // ART JOVE",
            cat: "FINALISTA // ART JOVE",
        },
        subtitle: {
            es: "La montaña no cambió. Cambiaron los ojos que la miraban.",
            en: "The mountain did not change. The eyes looking at it did.",
            cat: "La muntanya no va canviar. Van canviar els ulls que la miraven.",
        },
        description: {
            es: "Editorial de moda inspirada en la identidad visual de Herdes y en la transformación social y cultural de la España de los años 80. A través de los Pirineos como escenario principal, el proyecto explora la dualidad entre quienes habitan el territorio y quienes lo descubren, construyendo una narrativa visual donde paisaje, estilo e identidad dialogan desde dos miradas opuestas pero complementarias.",
            en: "Fashion editorial inspired by the visual identity of Herdes and the social and cultural transformation of 1980s Spain. Set in the Pyrenees as its main stage, the project explores the duality between those who inhabit the territory and those who discover it, building a visual narrative where landscape, style, and identity converse through two contrasting yet complementary perspectives.",
            cat: "Editorial de moda inspirada en la identitat visual d'Herdes i en la transformació social i cultural de l'Espanya dels anys 80. A través dels Pirineus com a escenari principal, el projecte explora la dualitat entre qui habita el territori i qui el descobreix, construint una narrativa visual on paisatge, estil i identitat dialoguen des de dues mirades oposades però complementàries.",
        },
        linkLabel: {
            es: "Ver proyecto",
            en: "View project",
            cat: "Veure projecte",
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
            intro: {
                title: {
                    es: "Tensión gráfica en gran formato",
                    en: "Graphic tension at large scale",
                    cat: "Tensió gràfica en gran format",
                },
                paragraph: {
                    es: "Propuesta finalista centrada en la economía visual y el impacto inmediato. Tipografía contundente y silencio compositivo para construir lectura a distancia y detalle de cerca.",
                    en: "A finalist piece built around visual economy and immediate impact. Decisive typography and deliberate negative space create both distance presence and close-up texture.",
                    cat: "Proposta finalista centrada en l'economia visual i l'impacte immediat. Tipografia contundent i silenci compositiu per construir lectura a distància i detall de prop.",
                },
                image: {
                    src: null,
                    alt: {
                        es: "Art Jove — Imagen vertical 4:5 (prueba 01)",
                        en: "Art Jove — Vertical 4:5 image (sample 01)",
                        cat: "Art Jove — Imatge vertical 4:5 (prova 01)",
                    },
                },
            },
            story: {
                image: {
                    src: null,
                    alt: {
                        es: "Art Jove — Imagen vertical 4:5 (prueba 02)",
                        en: "Art Jove — Vertical 4:5 image (sample 02)",
                        cat: "Art Jove — Imatge vertical 4:5 (prova 02)",
                    },
                },
                paragraph: {
                    es: "La producción física cuidó tintas, papel mate de alto gramaje y acabados de exposición para preservar la fuerza del contraste en la muestra itinerante del certamen.",
                    en: "Physical production focused on rich inks, heavyweight matte stock, and exhibition finishing to preserve crisp contrast across the competition's traveling show.",
                    cat: "La producció física va cuidar tintes, paper mat d'alt gramatge i acabats d'exposició per preservar la força del contrast en la mostra itinerant del certamen.",
                },
            },
            closingImage: {
                src: null,
                alt: {
                    es: "Art Jove — Cierre editorial 3:2",
                    en: "Art Jove — Editorial closing 3:2",
                    cat: "Art Jove — Tancament editorial 3:2",
                },
                aspectRatio: "3:2",
            },
        },
    },
];
