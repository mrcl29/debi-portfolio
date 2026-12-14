import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { LANDING_SECTION_IDS } from "@/constants/sections";
import { languages } from "@/i18n/ui";
import { getHtmlLang } from "@/i18n/utils";

const LOCALES = Object.keys(languages);
const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
);
const distDir = path.join(repoRoot, "dist");

function readDistFile(relPath) {
    const filePath = path.join(distDir, relPath);
    assert.ok(fs.existsSync(filePath), `Missing built file: dist/${relPath}`);
    return fs.readFileSync(filePath, "utf8");
}

function assertSeoAndA11yBasics(html, fileLabel, expectedHtmlLang) {
    assert.ok(
        html.includes(`<html lang="${expectedHtmlLang}"`),
        `${fileLabel} must use <html lang="${expectedHtmlLang}">`,
    );
    assert.ok(
        html.includes('<link rel="canonical" href="https://bydebora.es/'),
        `${fileLabel} must include canonical link for bydebora.es`,
    );
    assert.ok(
        html.includes('hreflang="x-default"'),
        `${fileLabel} must include x-default hreflang`,
    );
    assert.ok(
        html.includes('property="og:image"'),
        `${fileLabel} must include og:image meta`,
    );
    assert.ok(
        html.includes('type="application/ld+json"'),
        `${fileLabel} must include JSON-LD structured data`,
    );
    assert.ok(
        html.includes('href="#main-content"'),
        `${fileLabel} must include skip link to #main-content`,
    );
    const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
    assert.equal(
        h1Count,
        1,
        `${fileLabel} must render exactly 1 <h1> (found ${h1Count})`,
    );
}

describe("built static site smoke tests", () => {
    it("emits root, SEO, icon, 404, and localized landing and about routes", () => {
        const expectedRoutes = [
            "index.html",
            "about/index.html",
            "404.html",
            "robots.txt",
            "sitemap.xml",
            "site.webmanifest",
            "og-image.jpg",
            "apple-touch-icon.png",
            "favicon-32x32.png",
            "letter-d-multi-size.ico",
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

    it("renders localized landing pages with section IDs, SEO, single h1, hero slider, and about links", () => {
        for (const lang of LOCALES) {
            const html = readDistFile(`${lang}/index.html`);
            assertSeoAndA11yBasics(
                html,
                `dist/${lang}/index.html`,
                getHtmlLang(lang),
            );
            assert.ok(html.includes("<footer"));
            assert.ok(
                html.includes(`href="/${lang}/about/"`),
                `dist/${lang}/index.html missing navbar link href="/${lang}/about/"`,
            );
            assert.ok(
                html.includes('id="intro-photo-slider"'),
                `dist/${lang}/index.html missing intro photo slider`,
            );
            assert.ok(
                html.includes("hidden md:block"),
                `dist/${lang}/index.html missing mobile-hidden hero overlay class`,
            );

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

    it("renders standalone localized About pages with SEO, single h1, landing links, and language switcher", () => {
        for (const lang of LOCALES) {
            const html = readDistFile(`${lang}/about/index.html`);
            assertSeoAndA11yBasics(
                html,
                `dist/${lang}/about/index.html`,
                getHtmlLang(lang),
            );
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

    it("emits valid sitemap.xml, robots.txt, and noindex 404.html", () => {
        const sitemap = readDistFile("sitemap.xml");
        assert.ok(sitemap.includes('hreflang="ca"'));
        assert.ok(sitemap.includes('hreflang="x-default"'));

        const locUrls = Array.from(
            sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
            (match) => match[1],
        );
        assert.equal(
            locUrls.length,
            LOCALES.length * 2,
            "sitemap.xml should contain all localized landing and about URLs",
        );
        for (const locUrl of locUrls) {
            const parsed = new URL(locUrl);
            assert.equal(parsed.protocol, "https:");
            assert.equal(parsed.hostname, "bydebora.es");
        }

        const locUrlSet = new Set(locUrls);
        for (const lang of LOCALES) {
            assert.ok(
                locUrlSet.has(`https://bydebora.es/${lang}/`),
                `sitemap.xml missing https://bydebora.es/${lang}/`,
            );
            assert.ok(
                locUrlSet.has(`https://bydebora.es/${lang}/about/`),
                `sitemap.xml missing https://bydebora.es/${lang}/about/`,
            );
        }

        const robots = readDistFile("robots.txt");
        assert.ok(robots.includes("User-agent: *"));
        assert.ok(robots.includes("Sitemap: https://bydebora.es/sitemap.xml"));

        const notFound = readDistFile("404.html");
        assert.ok(notFound.includes('content="noindex, nofollow"'));
        assert.ok(notFound.includes("404"));
    });
});
