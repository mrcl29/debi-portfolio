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
                aspectRatio: "3:2",
            },
            {
                id: "project-1-slide-2",
                src: "/assets/projects/the_pyrenees_issue/the_pyrenees_issue_3.png",
                alt: {
                    es: "The Pyrenees Issue — Maquetación y portada editorial",
                    en: "The Pyrenees Issue — Maquetación y portada editorial",
                    cat: "The Pyrenees Issue — Maquetación y portada editorial",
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
                    en: "Editorial de moda y dirección artística inspirada en la identidad visual de la revista Hedes y en la transformación social y cultural que vivió España durante los años 80. El proyecto toma los Pirineos como escenario principal para construir una narrativa visual que dialoga entre tradición y cambio, explorando cómo un mismo paisaje puede adquirir significados distintos según la mirada de quien lo habita o de quien lo descubre por primera vez.",
                    cat: "Editorial de moda y dirección artística inspirada en la identidad visual de la revista Hedes y en la transformación social y cultural que vivió España durante los años 80. El proyecto toma los Pirineos como escenario principal para construir una narrativa visual que dialoga entre tradición y cambio, explorando cómo un mismo paisaje puede adquirir significados distintos según la mirada de quien lo habita o de quien lo descubre por primera vez.",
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
                    en: `El proceso comenzó con una fase de investigación centrada en el lenguaje gráfico y editorial de la prensa cultural de la época, así como en los cambios sociales que marcaron la transición. A partir de este análisis surgió el concepto “La montaña no cambió. Cambiaron los ojos que la miraban”, una idea que sirvió como punto de partida para desarrollar toda la propuesta creativa.

                    La dirección artística se construyó alrededor de esta dualidad, definiendo dos perfiles narrativos opuestos pero complementarios: el habitante local, profundamente vinculado al territorio, y el visitante que lo observa desde una perspectiva nueva y fascinada.Esta tensión conceptual se trasladó al estilismo, la selección de localizaciones, la composición fotográfica y el diseño editorial, generando un relato visual coherente y lleno de contrastes.

                    El resultado es una editorial que combina moda, paisaje y narrativa visual para reflexionar sobre la identidad, la percepción y la evolución cultural, transformando los Pirineos en un escenario donde pasado y presente conviven a través de la imagen."`,
                    cat: `El proceso comenzó con una fase de investigación centrada en el lenguaje gráfico y editorial de la prensa cultural de la época, así como en los cambios sociales que marcaron la transición. A partir de este análisis surgió el concepto “La montaña no cambió. Cambiaron los ojos que la miraban”, una idea que sirvió como punto de partida para desarrollar toda la propuesta creativa.

                    La dirección artística se construyó alrededor de esta dualidad, definiendo dos perfiles narrativos opuestos pero complementarios: el habitante local, profundamente vinculado al territorio, y el visitante que lo observa desde una perspectiva nueva y fascinada.Esta tensión conceptual se trasladó al estilismo, la selección de localizaciones, la composición fotográfica y el diseño editorial, generando un relato visual coherente y lleno de contrastes.

                    El resultado es una editorial que combina moda, paisaje y narrativa visual para reflexionar sobre la identidad, la percepción y la evolución cultural, transformando los Pirineos en un escenario donde pasado y presente conviven a través de la imagen.`,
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
                    en: "Conectar con la nueva Generación. Rediseño integral de la identidad visual, con el objetivo de acercar la escuela a un público joven y mejorar su conexión con su entorno.",
                    cat: "Conectar con la nueva Generación. Rediseño integral de la identidad visual, con el objetivo de acercar la escuela a un público joven y mejorar su conexión con su entorno.",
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
                    en: `Esment Escola Professional es un centro de formación de Esment que ofrece programas formativos orientados a la inserción laboral, dirigidos tanto a jóvenes como a personas con discapacidad intelectual, personas en situación de vulnerabilidad y otros perfiles que buscan mejorar sus oportunidades profesionales.
                    
                    Este proyecto plantea un rediseño integral de su identidad visual y comunicación, con el objetivo de acercar la escuela a un público más joven y hacer más visible su propuesta formativa, sin perder los valores de inclusión, igualdad y diversidad que forman parte de su esencia.
                    
                    La propuesta desarrolla un nuevo sistema de identidad(logotipo, color, tipografía, iconografía, patrones y aplicaciones físicas y digitales) construido bajo una idea central: utilizar el diseño como herramienta de inclusión y transformación social, creando una comunicación más cercana, accesible y representativa de las personas a las que se dirige.`,
                    cat: `Esment Escola Professional es un centro de formación de Esment que ofrece programas formativos orientados a la inserción laboral, dirigidos tanto a jóvenes como a personas con discapacidad intelectual, personas en situación de vulnerabilidad y otros perfiles que buscan mejorar sus oportunidades profesionales.
                    
                    Este proyecto plantea un rediseño integral de su identidad visual y comunicación, con el objetivo de acercar la escuela a un público más joven y hacer más visible su propuesta formativa, sin perder los valores de inclusión, igualdad y diversidad que forman parte de su esencia.
                    
                    La propuesta desarrolla un nuevo sistema de identidad(logotipo, color, tipografía, iconografía, patrones y aplicaciones físicas y digitales) construido bajo una idea central: utilizar el diseño como herramienta de inclusión y transformación social, creando una comunicación más cercana, accesible y representativa de las personas a las que se dirige.`,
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
                    en: "Diseño y desarrollo de la identidad visual de la III edición de ¿Cuál es tu huella? Iniciativas y empresas que aportan valor, un encuentro creado para dar visibilidad a proyectos, profesionales y organizaciones comprometidas con la generación de un impacto positivo en la sociedad. El reto consistió en construir una comunicación capaz de transmitir los valores del evento de una forma cercana, inclusiva e inspiradora, conectando con perfiles muy diversos sin perder coherencia visual.",
                    cat: "Diseño y desarrollo de la identidad visual de la III edición de ¿Cuál es tu huella? Iniciativas y empresas que aportan valor, un encuentro creado para dar visibilidad a proyectos, profesionales y organizaciones comprometidas con la generación de un impacto positivo en la sociedad. El reto consistió en construir una comunicación capaz de transmitir los valores del evento de una forma cercana, inclusiva e inspiradora, conectando con perfiles muy diversos sin perder coherencia visual.",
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
                    en: `El proceso comenzó con una fase de análisis de los objetivos del encuentro, su público y los mensajes clave que debían comunicarse. A partir de esta investigación se desarrolló una identidad gráfica basada en conceptos como la huella, la contribución colectiva y la capacidad de generar cambios positivos desde diferentes ámbitos profesionales y empresariales. La propuesta apostó por un lenguaje visual accesible, claro y adaptable, poniendo especial atención en la legibilidad, la jerarquía de la información y la inclusión.
                    
                    La identidad se construyó para reflejar valores como la inspiración, el compromiso, la innovación y la responsabilidad social, utilizando recursos gráficos capaces de transmitir dinamismo y cercanía sin perder profesionalidad.Una vez definida la línea visual, se desarrolló un sistema gráfico versátil que permitió mantener la coherencia de la comunicación en todos los soportes.
                    
                    El proyecto incluyó la aplicación de la identidad en múltiples formatos, tanto digitales como físicos: materiales promocionales, piezas para redes sociales, elementos expositivos, señalética, acreditaciones y recursos de apoyo para el evento.El resultado fue una comunicación visual sólida y reconocible que contribuyó a reforzar la visibilidad del encuentro y a poner en valor las iniciativas y proyectos participantes.`,
                    cat: `El proceso comenzó con una fase de análisis de los objetivos del encuentro, su público y los mensajes clave que debían comunicarse. A partir de esta investigación se desarrolló una identidad gráfica basada en conceptos como la huella, la contribución colectiva y la capacidad de generar cambios positivos desde diferentes ámbitos profesionales y empresariales. La propuesta apostó por un lenguaje visual accesible, claro y adaptable, poniendo especial atención en la legibilidad, la jerarquía de la información y la inclusión.
                    
                    La identidad se construyó para reflejar valores como la inspiración, el compromiso, la innovación y la responsabilidad social, utilizando recursos gráficos capaces de transmitir dinamismo y cercanía sin perder profesionalidad.Una vez definida la línea visual, se desarrolló un sistema gráfico versátil que permitió mantener la coherencia de la comunicación en todos los soportes.
                    
                    El proyecto incluyó la aplicación de la identidad en múltiples formatos, tanto digitales como físicos: materiales promocionales, piezas para redes sociales, elementos expositivos, señalética, acreditaciones y recursos de apoyo para el evento.El resultado fue una comunicación visual sólida y reconocible que contribuyó a reforzar la visibilidad del encuentro y a poner en valor las iniciativas y proyectos participantes.`,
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
