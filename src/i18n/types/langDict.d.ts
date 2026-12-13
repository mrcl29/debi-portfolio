// src/i18n/types/langDict.d.ts
import type { LandingSectionId } from "@/constants/sections";

export type SectionsContent = Record<LandingSectionId, string>;

export interface NavContent {
    toggleTheme: string;
    changeLanguage: string;
    openMenu: string;
    closeMenu: string;
}

export interface A11yContent {
    skipToContent: string;
    primaryNavLabel: string;
    archiveFiltersLabel: string;
    archiveFilterStatus: string;
}

export interface IntroSectionContent {
    roleTitle: string;
    tags: [string, string, string, string];
    description: string;
    ctaProjects: string;
    ctaContact: string;
    statement: string;
}

export interface ContactSectionContent {
    headline: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitLabel: string;
    sendingLabel: string;
    subjectPrefix: string;
    validationRequired: string;
    validationEmail: string;
    successMessage: string;
    errorMessage: string;
    notConfiguredError: string;
    opensInNewWindow: string;
}

export interface FooterContent {
    rightsReserved: string;
    designedBy: string;
    andDevelopedBy: string;
}

export interface PageContent {
    title: string;
    seoTitle: string;
    description: string;
}

export interface NotFoundPageContent {
    title: string;
    heading: string;
    description: string;
    ctaHome: string;
}

export interface PageMap {
    index: PageContent;
    about: PageContent;
    notFound: NotFoundPageContent;
}

export default interface LangDict {
    intro: {
        phrases: [string, string];
    };
    nav: NavContent;
    a11y: A11yContent;
    sections: SectionsContent;
    landingIntro: IntroSectionContent;
    contact: ContactSectionContent;
    footer: FooterContent;
    pages: PageMap;
}
