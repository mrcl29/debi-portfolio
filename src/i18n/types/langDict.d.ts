// src/i18n/types/langDict.d.ts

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
  pages: PageMap;
}
