// src/i18n/ui.ts
import { fullOwnerName } from "@/constants/constants";
import type langDict from "./types/langDict";

export const languages = {
    es: 'Español',
    en: 'English',
    cat: 'Català',
};

export const defaultLang = 'es';

export const ui: Record<keyof typeof languages, langDict> = {
    es: {
        intro: {
            phrases: ["Hola, mi nombre es " + fullOwnerName + "...", "...soy diseñadora gráfica y directora de arte..."],
        },
        nav: {
            projects: 'Proyectos',
            archive: 'Archivo',
            services: 'Servicios',
            about: 'Sobre mí',
            contact: 'Contacto',
            toggleTheme: 'Cambiar tema',
            changeLanguage: 'Cambiar idioma',
            openMenu: 'Abrir menú',
            closeMenu: 'Cerrar menú',
        },
        pages: {
            index: {
                title: 'Inicio',
            },
        },
    },
    en: {
        intro: {
            phrases: ["Hello, my name is " + fullOwnerName + "...", "...I am a graphic designer and art director..."],
        },
        nav: {
            projects: 'Projects',
            archive: 'Archive',
            services: 'Services',
            about: 'About me',
            contact: 'Contact',
            toggleTheme: 'Toggle theme',
            changeLanguage: 'Change language',
            openMenu: 'Open menu',
            closeMenu: 'Close menu',
        },
        pages: {
            index: {
                title: 'Home',
            },
        },
    },
    cat: {
        intro: {
            phrases: ["Hola, el meu nom és " + fullOwnerName + "...", "...sóc dissenyadora gràfica i directora d'art..."],
        },
        nav: {
            projects: 'Projectes',
            archive: 'Arxiu',
            services: 'Serveis',
            about: 'Sobre mi',
            contact: 'Contacte',
            toggleTheme: 'Canviar tema',
            changeLanguage: 'Canviar idioma',
            openMenu: 'Obrir menú',
            closeMenu: 'Tancar menú',
        },
        pages: {
            index: {
                title: 'Inici',
            },
        },
    },
};
