import type { APIRoute } from "astro";
import { defaultLang, languages } from "@/i18n/ui";
import { getHtmlLang, type Lang } from "@/i18n/utils";

const LOCALES = Object.keys(languages) as Lang[];
const ROUTE_PATHS = ["/", "/about/"];

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export const GET: APIRoute = ({ site }) => {
    const siteOrigin = site ?? new URL("https://bydebora.es");
    const lastmod = new Date().toISOString().split("T")[0];

    const urlEntries = ROUTE_PATHS.flatMap((routeSuffix) => {
        const suffix = routeSuffix === "/" ? "/" : routeSuffix;
        const alternates = LOCALES.map((lang) => ({
            lang,
            hreflang: getHtmlLang(lang),
            href: new URL(`/${lang}${suffix}`, siteOrigin).toString(),
        }));
        const xDefaultHref =
            alternates.find((alt) => alt.lang === defaultLang)?.href ??
            alternates[0].href;

        return alternates.map((entry) => {
            const alternateLinks = alternates
                .map(
                    (alt) =>
                        `        <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
                )
                .join("\n");

            return `    <url>
        <loc>${escapeXml(entry.href)}</loc>
        <lastmod>${lastmod}</lastmod>
        <priority>${suffix === "/" ? "1.0" : "0.8"}</priority>
${alternateLinks}
        <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefaultHref)}" />
    </url>`;
        });
    }).join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>
`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
        },
    });
};
