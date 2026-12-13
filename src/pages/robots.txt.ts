import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
    const siteOrigin = site ?? new URL("https://bydebora.es");
    const sitemapUrl = new URL("/sitemap.xml", siteOrigin).toString();

    const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        },
    });
};
