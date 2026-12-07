// src/i18n/types/langDict.d.ts

export interface NavContent {
  projects: string;
  archive: string;
  services: string;
  about: string;
  contact: string;
  toggleTheme: string;
  changeLanguage: string;
  openMenu: string;
  closeMenu: string;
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
  pages: PageMap;
}
