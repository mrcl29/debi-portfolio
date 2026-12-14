// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

const env =
    /** @type {{ process?: { env?: Record<string, string | undefined> } }} */ (
        globalThis
    ).process?.env ?? {};

const rawSite = env.SITE_URL?.trim() || "https://bydebora.es";

const site = rawSite.replace(/\/+$/, "");

// https://astro.build/config
export default defineConfig({
    site,
    prefetch: true,
    build: {
        inlineStylesheets: "always",
    },
    i18n: {
        defaultLocale: "es",
        locales: ["es", "en", "cat"],
        // Esto le dice a Astro: "No generes rutas ni redirecciones automáticas,
        // yo me encargo de todo con la carpeta [lang]".
        routing: "manual",
    },

    vite: {
        plugins: [tailwindcss()],
    },
});
