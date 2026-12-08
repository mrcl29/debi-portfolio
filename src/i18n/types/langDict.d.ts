// src/i18n/types/langDict.d.ts
import type { LandingSectionId } from "@/constants/sections";

export type SectionsContent = Record<LandingSectionId, string>;

export interface NavContent {
  toggleTheme: string;
  changeLanguage: string;
  openMenu: string;
  closeMenu: string;
}

export interface IntroSectionContent {
  roleTitle: string;
  tags: [string, string, string, string];
  description: string;
  ctaProjects: string;
  ctaContact: string;
  statement: string;
}

export interface PageContent {
  title: string;
}

export interface PageMap {
  index: PageContent;
}

export default interface LangDict {
  intro: {
    phrases: [string, string];
  };
  nav: NavContent;
  sections: SectionsContent;
  landingIntro: IntroSectionContent;
  pages: PageMap;
}
