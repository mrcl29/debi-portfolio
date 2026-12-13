// src/i18n/ui.ts
import { fullName, fullOwnerName } from "@/constants/constants";
import type langDict from "./types/langDict";

export const languages = {
    es: "Español",
    en: "English",
    cat: "Català",
};

export const defaultLang = "es";

export const ui: Record<keyof typeof languages, langDict> = {
    es: {
        intro: {
            phrases: [
                "Hola, mi nombre es " + fullOwnerName + "...",
                "...soy diseñadora gráfica y directora de arte...",
            ],
        },
        nav: {
            toggleTheme: "Cambiar tema",
            changeLanguage: "Cambiar idioma",
            openMenu: "Abrir menú",
            closeMenu: "Cerrar menú",
        },
        a11y: {
            skipToContent: "Saltar al contenido",
            primaryNavLabel: "Navegación principal",
            archiveFiltersLabel: "Filtrar archivo por categoría",
            archiveFilterStatus: "Mostrando {count} elementos en {filter}",
        },
        sections: {
            projects: "Proyectos",
            archive: "Archivo de fotos",
            process: "Proceso creativo",
            services: "Servicios",
            // about: 'Sobre mí',
            contact: "Contacto",
        },
        landingIntro: {
            roleTitle: "Diseñadora gráfica // Directora de Arte",
            tags: [
                "Identidad visual",
                "Branding",
                "Eventos",
                "Dirección de Arte",
            ],
            description:
                "Combino creatividad, estrategia y sensibilidad estética para desarrollar proyectos que comunican, conectan y dejan huella.",
            ctaProjects: "Ver proyectos",
            ctaContact: "Contactar",
            statement: "Diseño con criterio, no con decoración.",
        },
        contact: {
            headline: "¿Hablamos de tu próximo proyecto?",
            nameLabel: "Nombre",
            emailLabel: "Email",
            messageLabel: "Cuéntame tu proyecto",
            submitLabel: "Enviar mensaje",
            sendingLabel: "Enviando...",
            subjectPrefix: "Nuevo mensaje desde el portfolio",
            validationRequired: "Por favor, completa todos los campos.",
            validationEmail: "Por favor, introduce un email válido.",
            successMessage:
                "Mensaje enviado correctamente. ¡Gracias por escribir!",
            errorMessage:
                "No se pudo enviar el mensaje. Inténtalo de nuevo o escribe directamente al email.",
            notConfiguredError: "El formulario no está configurado todavía.",
            opensInNewWindow: "abre en una nueva ventana",
        },
        footer: {
            rightsReserved: "Todos los derechos reservados",
            designedBy: "Diseñado por",
            andDevelopedBy: "y desarrollado por",
        },
        pages: {
            index: {
                title: "Inicio",
                seoTitle: `${fullName} — Diseñadora gráfica y Directora de Arte`,
                description:
                    "Portfolio de Debora Milenova, diseñadora gráfica y directora de arte en Mallorca. Proyectos de identidad visual, branding, dirección editorial y eventos.",
            },
            about: {
                title: "Sobre mí",
                seoTitle: `Sobre mí — ${fullName} | Diseño Gráfico y Dirección de Arte`,
                description:
                    "Trayectoria profesional, formación y reconocimientos de Debora Milenova, diseñadora gráfica y directora de arte especializada en branding y editorial.",
            },
            notFound: {
                title: "Página no encontrada",
                heading: "Página no encontrada",
                description:
                    "La página que buscas no existe o ha sido movida. Puedes volver al portfolio principal en tu idioma.",
                ctaHome: "Volver al inicio",
            },
        },
    },
    en: {
        intro: {
            phrases: [
                "Hello, my name is " + fullOwnerName + "...",
                "...I am a graphic designer and art director...",
            ],
        },
        nav: {
            toggleTheme: "Toggle theme",
            changeLanguage: "Change language",
            openMenu: "Open menu",
            closeMenu: "Close menu",
        },
        a11y: {
            skipToContent: "Skip to content",
            primaryNavLabel: "Primary navigation",
            archiveFiltersLabel: "Filter archive by category",
            archiveFilterStatus: "Showing {count} items in {filter}",
        },
        sections: {
            projects: "Projects",
            archive: "Archive",
            process: "Creative process",
            services: "Services",
            // about: 'About me',
            contact: "Contact",
        },
        landingIntro: {
            roleTitle: "Graphic Designer // Art Director",
            tags: ["Visual Identity", "Branding", "Events", "Art Direction"],
            description:
                "I combine creativity, strategy, and aesthetic sensitivity to develop projects that communicate, connect, and leave a mark.",
            ctaProjects: "View projects",
            ctaContact: "Contact",
            statement: "Design with purpose, not decoration.",
        },
        contact: {
            headline: "Shall we talk about your next project?",
            nameLabel: "Name",
            emailLabel: "Email",
            messageLabel: "Tell me about your project",
            submitLabel: "Send message",
            sendingLabel: "Sending...",
            subjectPrefix: "New portfolio message",
            validationRequired: "Please fill in all fields.",
            validationEmail: "Please enter a valid email address.",
            successMessage:
                "Message sent successfully. Thanks for reaching out!",
            errorMessage:
                "Could not send the message. Please try again or email directly.",
            notConfiguredError: "The contact form is not configured yet.",
            opensInNewWindow: "opens in a new window",
        },
        footer: {
            rightsReserved: "All rights reserved",
            designedBy: "Designed by",
            andDevelopedBy: "and developed by",
        },
        pages: {
            index: {
                title: "Home",
                seoTitle: `${fullName} — Graphic Designer & Art Director`,
                description:
                    "Portfolio of Debora Milenova, graphic designer and art director. Projects in visual identity, branding, editorial direction, and event design.",
            },
            about: {
                title: "About me",
                seoTitle: `About me — ${fullName} | Graphic Design & Art Direction`,
                description:
                    "Work experience, education, and awards of Debora Milenova, graphic designer and art director focused on branding and editorial design.",
            },
            notFound: {
                title: "Page not found",
                heading: "Page not found",
                description:
                    "The page you are looking for does not exist or has moved. Return to the main portfolio in your preferred language.",
                ctaHome: "Back to home",
            },
        },
    },
    cat: {
        intro: {
            phrases: [
                "Hola, el meu nom és " + fullOwnerName + "...",
                "...sóc dissenyadora gràfica i directora d'art...",
            ],
        },
        nav: {
            toggleTheme: "Canviar tema",
            changeLanguage: "Canviar idioma",
            openMenu: "Obrir menú",
            closeMenu: "Tancar menú",
        },
        a11y: {
            skipToContent: "Saltar al contingut",
            primaryNavLabel: "Navegació principal",
            archiveFiltersLabel: "Filtrar arxiu per categoria",
            archiveFilterStatus: "Mostrant {count} elements a {filter}",
        },
        sections: {
            projects: "Projectes",
            archive: "Arxiu",
            process: "Procés creatiu",
            services: "Serveis",
            // about: 'Sobre mi',
            contact: "Contacte",
        },
        landingIntro: {
            roleTitle: "Dissenyadora gràfica // Directora d'Art",
            tags: [
                "Identitat visual",
                "Branding",
                "Esdeveniments",
                "Direcció d'Art",
            ],
            description:
                "Combino creativitat, estratègia i sensibilitat estètica per desenvolupar projectes que comuniquen, connecten i deixen empremta.",
            ctaProjects: "Veure projectes",
            ctaContact: "Contactar",
            statement: "Disseny amb criteri, no amb decoració.",
        },
        contact: {
            headline: "Parlem del teu pròxim projecte?",
            nameLabel: "Nom",
            emailLabel: "Email",
            messageLabel: "Explica'm el teu projecte",
            submitLabel: "Enviar missatge",
            sendingLabel: "Enviant...",
            subjectPrefix: "Nou missatge des del portfoli",
            validationRequired: "Si us plau, emplena tots els camps.",
            validationEmail: "Si us plau, introdueix un email vàlid.",
            successMessage:
                "Missatge enviat correctament. Gràcies per escriure!",
            errorMessage:
                "No s'ha pogut enviar el missatge. Torna-ho a provar o escriu directament a l'email.",
            notConfiguredError: "El formulari encara no està configurat.",
            opensInNewWindow: "s'obre en una finestra nova",
        },
        footer: {
            rightsReserved: "Tots els drets reservats",
            designedBy: "Dissenyat per",
            andDevelopedBy: "i desenvolupat per",
        },
        pages: {
            index: {
                title: "Inici",
                seoTitle: `${fullName} — Dissenyadora gràfica i Directora d'Art`,
                description:
                    "Portfoli de Debora Milenova, dissenyadora gràfica i directora d'art a Mallorca. Projectes d'identitat visual, branding, editorial i esdeveniments.",
            },
            about: {
                title: "Sobre mi",
                seoTitle: `Sobre mi — ${fullName} | Disseny Gràfic i Direcció d'Art`,
                description:
                    "Trajectòria professional, formació i reconeixements de Debora Milenova, dissenyadora gràfica i directora d'art especialitzada en branding.",
            },
            notFound: {
                title: "Pàgina no trobada",
                heading: "Pàgina no trobada",
                description:
                    "La pàgina que cerques no existeix o s'ha mogut. Pots tornar al portfoli principal en el teu idioma.",
                ctaHome: "Tornar a l'inici",
            },
        },
    },
};
