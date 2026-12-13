// src/i18n/ui.ts
import { fullOwnerName } from "@/constants/constants";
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
            },
            about: {
                title: "Sobre mí",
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
            },
            about: {
                title: "About me",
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
            },
            about: {
                title: "Sobre mi",
            },
        },
    },
};
