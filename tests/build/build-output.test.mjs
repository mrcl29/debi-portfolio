import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { LANDING_SECTION_IDS } from "@/constants/sections";
import { languages } from "@/i18n/ui";

const LOCALES = Object.keys(languages);
const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
);
const distDir = path.join(repoRoot, "dist");

function readDistHtml(relPath) {
    const filePath = path.join(distDir, relPath);
    assert.ok(fs.existsSync(filePath), `Missing built file: dist/${relPath}`);
    return fs.readFileSync(filePath, "utf8");
}

describe("built static site smoke tests", () => {
    it("emits root and localized landing and about routes", () => {
        const expectedRoutes = [
            "index.html",
            "about/index.html",
            ...LOCALES.flatMap((lang) => [
                `${lang}/index.html`,
                `${lang}/about/index.html`,
            ]),
        ];

        for (const route of expectedRoutes) {
            const fullPath = path.join(distDir, route);
            assert.ok(fs.existsSync(fullPath), `Expected route dist/${route}`);
        }
    });

    it("renders localized landing pages with section IDs, relative anchors, and no about links", () => {
        for (const lang of LOCALES) {
            const html = readDistHtml(`${lang}/index.html`);
            assert.ok(html.includes(`<html lang="${lang}"`));
            assert.ok(html.includes("<footer"));
            assert.ok(!html.includes(`/${lang}/about/`));

            for (const sectionId of LANDING_SECTION_IDS) {
                assert.ok(
                    html.includes(`id="${sectionId}"`),
                    `dist/${lang}/index.html missing section id="${sectionId}"`,
                );
                assert.ok(
                    html.includes(`href="#${sectionId}"`),
                    `dist/${lang}/index.html missing relative nav href="#${sectionId}"`,
                );
            }
        }
    });

    it("renders standalone localized About pages with cross-page landing links and language switcher", () => {
        for (const lang of LOCALES) {
            const html = readDistHtml(`${lang}/about/index.html`);
            assert.ok(html.includes(`<html lang="${lang}"`));
            assert.ok(html.includes("<footer"));
            assert.ok(html.includes(`href="/${lang}/#projects"`));
            assert.ok(html.includes(`href="/${lang}/#contact"`));

            for (const targetLang of LOCALES) {
                assert.ok(
                    html.includes(`href="/${targetLang}/about/"`),
                    `dist/${lang}/about/index.html missing language link /${targetLang}/about/`,
                );
            }
        }
    });
});
