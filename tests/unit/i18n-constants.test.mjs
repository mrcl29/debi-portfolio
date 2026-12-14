import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { aboutContent } from "@/constants/about";
import { ARCHIVE_TAG_LABELS, archiveItems } from "@/constants/archive";
import { introCarouselImages } from "@/constants/carousel";
import { INTRO_PHOTO_INTERVAL_MS, introPhotos } from "@/constants/introPhotos";
import { processSteps } from "@/constants/process";
import { projects } from "@/constants/projects";
import { services } from "@/constants/services";
import { defaultLang, languages, ui } from "@/i18n/ui";
import {
    getHtmlLang,
    getLangFromUrl,
    getLocalizedPath,
    getOgLocale,
} from "@/i18n/utils";

const LOCALES = Object.keys(languages);
const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
);
const assetImagesDir = path.join(repoRoot, "src/assets/images");

function assertAllLocalesNonEmpty(localized, label, allowEmpty = false) {
    assert.ok(
        localized && typeof localized === "object",
        `${label} must exist`,
    );
    for (const locale of LOCALES) {
        assert.equal(
            typeof localized[locale],
            "string",
            `${label}.${locale} must be a string`,
        );
        if (!allowEmpty) {
            assert.ok(
                localized[locale].trim().length > 0,
                `${label}.${locale} must not be empty`,
            );
        }
    }
}

function assertTranslatedFromSpanish(localized, label) {
    assertAllLocalesNonEmpty(localized, label);
    assert.notEqual(
        localized.en.trim(),
        localized.es.trim(),
        `${label}.en must be translated from Spanish`,
    );
    assert.notEqual(
        localized.cat.trim(),
        localized.es.trim(),
        `${label}.cat must be translated from Spanish`,
    );
}

describe("i18n constants and translations", () => {
    it("translates process steps into all supported locales", () => {
        assert.ok(processSteps.length > 0);
        for (const step of processSteps) {
            assertTranslatedFromSpanish(
                step.description,
                `process.${step.id}.description`,
            );
            assertAllLocalesNonEmpty(step.title, `process.${step.id}.title`);
        }
    });

    it("translates services into all supported locales", () => {
        assert.ok(services.length > 0);
        for (const service of services) {
            assertAllLocalesNonEmpty(
                service.title,
                `services.${service.id}.title`,
            );
            assertTranslatedFromSpanish(
                service.description,
                `services.${service.id}.description`,
            );
        }
    });

    it("has valid localized archive tag labels and items", () => {
        for (const [key, label] of Object.entries(ARCHIVE_TAG_LABELS)) {
            assertAllLocalesNonEmpty(label, `ARCHIVE_TAG_LABELS.${key}`);
        }

        assert.ok(archiveItems.length > 0);
        for (const item of archiveItems) {
            assertAllLocalesNonEmpty(item.alt, `archive.${item.id}.alt`);
            const allowEmptyType = item.type.es.trim() === "";
            assertAllLocalesNonEmpty(
                item.type,
                `archive.${item.id}.type`,
                allowEmptyType,
            );
        }
    });

    it("translates About page content into all supported locales", () => {
        assertAllLocalesNonEmpty(aboutContent.photo.alt, "about.photo.alt");
        assertTranslatedFromSpanish(
            aboutContent.intro.greeting,
            "about.intro.greeting",
        );
        assertTranslatedFromSpanish(
            aboutContent.intro.description,
            "about.intro.description",
        );

        for (const [key, title] of Object.entries(aboutContent.sectionTitles)) {
            assertTranslatedFromSpanish(title, `about.sectionTitles.${key}`);
        }

        for (const exp of aboutContent.experiences) {
            assertAllLocalesNonEmpty(exp.title, `about.experiences.${exp.id}`);
            assertTranslatedFromSpanish(
                exp.description,
                `about.experiences.${exp.id}.description`,
            );
        }

        for (const group of aboutContent.skillGroups) {
            assertAllLocalesNonEmpty(
                group.area,
                `about.skillGroups.${group.id}.area`,
            );
            for (const [idx, skill] of group.items.entries()) {
                assertAllLocalesNonEmpty(
                    skill,
                    `about.skillGroups.${group.id}.items[${idx}]`,
                );
            }
        }

        for (const edu of aboutContent.education) {
            assertTranslatedFromSpanish(
                edu.name,
                `about.education.${edu.id}.name`,
            );
            assertAllLocalesNonEmpty(
                edu.institution,
                `about.education.${edu.id}.institution`,
            );
        }

        for (const award of aboutContent.awardsAndPublications) {
            assertAllLocalesNonEmpty(award.title, `about.awards.${award.id}`);
            if (award.subtitle) {
                assertAllLocalesNonEmpty(
                    award.subtitle,
                    `about.awards.${award.id}.subtitle`,
                );
            }
            assertTranslatedFromSpanish(
                award.description,
                `about.awards.${award.id}.description`,
            );
        }

        for (const group of aboutContent.otherProjectGroups) {
            assertAllLocalesNonEmpty(
                group.area,
                `about.otherProjectGroups.${group.id}.area`,
            );
            for (const project of group.projects) {
                assertAllLocalesNonEmpty(
                    project.title,
                    `about.otherProjectGroups.${group.id}.${project.id}.title`,
                );
                assert.ok(
                    project.href.startsWith("https://"),
                    `about.otherProjectGroups.${group.id}.${project.id}.href must be https`,
                );
            }
        }
    });

    it("translates projects and gallery/detail fields into all supported locales", () => {
        assert.ok(projects.length > 0);
        for (const project of projects) {
            assertTranslatedFromSpanish(
                project.imageAlt,
                `projects.${project.id}.imageAlt`,
            );
            assertTranslatedFromSpanish(
                project.caption,
                `projects.${project.id}.caption`,
            );
            assertTranslatedFromSpanish(
                project.subtitle,
                `projects.${project.id}.subtitle`,
            );
            assertTranslatedFromSpanish(
                project.description,
                `projects.${project.id}.description`,
            );

            const hasDetails = project.linkLabel.es.trim().length > 0;
            if (hasDetails) {
                assertTranslatedFromSpanish(
                    project.linkLabel,
                    `projects.${project.id}.linkLabel`,
                );
                assertTranslatedFromSpanish(
                    project.closeLabel,
                    `projects.${project.id}.closeLabel`,
                );

                for (const slide of project.gallery) {
                    assertTranslatedFromSpanish(
                        slide.alt,
                        `projects.${project.id}.gallery.${slide.id}.alt`,
                    );
                }

                assertTranslatedFromSpanish(
                    project.details.intro.paragraph,
                    `projects.${project.id}.details.intro.paragraph`,
                );
                assertTranslatedFromSpanish(
                    project.details.story.paragraph,
                    `projects.${project.id}.details.story.paragraph`,
                );
                assertTranslatedFromSpanish(
                    project.details.closingImage.alt,
                    `projects.${project.id}.details.closingImage.alt`,
                );
            }
        }
    });

    it("translates intro carousel image alts into all supported locales", () => {
        assert.ok(introCarouselImages.length > 0);
        for (const slide of introCarouselImages) {
            assertTranslatedFromSpanish(slide.alt, `carousel.${slide.id}.alt`);
        }
    });

    it("configures intro photos slider with valid interval and localized alts", () => {
        assert.equal(INTRO_PHOTO_INTERVAL_MS, 1000);
        assert.ok(introPhotos.length > 0);
        for (const photo of introPhotos) {
            assertTranslatedFromSpanish(
                photo.alt,
                `introPhotos.${photo.id}.alt`,
            );
        }
    });

    it("contains valid public asset paths across constants", () => {
        const assetPaths = [];

        if (typeof aboutContent.photo.src === "string") {
            assetPaths.push(aboutContent.photo.src);
        }
        for (const item of archiveItems) {
            if (typeof item.path === "string") assetPaths.push(item.path);
        }
        for (const item of introCarouselImages) {
            if (typeof item.src === "string") assetPaths.push(item.src);
        }
        for (const item of introPhotos) {
            if (typeof item.src === "string") assetPaths.push(item.src);
        }
        for (const project of projects) {
            if (typeof project.image === "string")
                assetPaths.push(project.image);
            for (const slide of project.gallery) {
                if (typeof slide.src === "string") assetPaths.push(slide.src);
            }
            for (const img of [
                project.details.intro.image.src,
                project.details.story.image.src,
                project.details.closingImage.src,
            ]) {
                if (typeof img === "string") assetPaths.push(img);
            }
        }

        assert.ok(assetPaths.length > 0);
        for (const assetPath of assetPaths) {
            assert.ok(
                assetPath.startsWith("/assets/"),
                `Unexpected asset path prefix: ${assetPath}`,
            );
            const diskPath = path.join(
                assetImagesDir,
                assetPath.slice("/assets/".length),
            );
            assert.ok(
                fs.existsSync(diskPath),
                `Referenced asset does not exist on disk: ${assetPath}`,
            );
        }
    });

    it("resolves locale URLs cleanly in i18n utils", () => {
        assert.equal(Object.keys(ui).length, LOCALES.length);
        assert.equal(
            getLangFromUrl(new URL("https://example.com/en/about/")),
            "en",
        );
        assert.equal(
            getLangFromUrl(new URL("https://example.com/cat/")),
            "cat",
        );
        assert.equal(
            getLangFromUrl(new URL("https://example.com/unknown/")),
            defaultLang,
        );
        assert.equal(getLocalizedPath("/es/about/", "en"), "/en/about/");
        assert.equal(getLocalizedPath("/es/", "cat"), "/cat/");
        assert.equal(getLocalizedPath("/", "en"), "/en/");
        assert.equal(getHtmlLang("cat"), "ca");
        assert.equal(getHtmlLang("es"), "es");
        assert.equal(getHtmlLang("en"), "en");
        assert.equal(getOgLocale("cat"), "ca_ES");
        assert.equal(getOgLocale("es"), "es_ES");
        assert.equal(getOgLocale("en"), "en_US");
    });
});
