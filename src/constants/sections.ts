import type LangDict from "@/i18n/types/langDict";

export const LANDING_SECTION_IDS = [
    "projects",
    "process",
    "services",
    "archive",
    // "about",
    "contact",
] as const;

export type LandingSectionId = (typeof LANDING_SECTION_IDS)[number];

export interface LandingSection {
    id: LandingSectionId;
    title: string;
}

export function getLandingSections(t: LangDict): LandingSection[] {
    return LANDING_SECTION_IDS.map((id) => ({
        id,
        title: t.sections[id],
    }));
}

export function getLandingSection(
    t: LangDict,
    id: LandingSectionId,
): LandingSection {
    return {
        id,
        title: t.sections[id],
    };
}
