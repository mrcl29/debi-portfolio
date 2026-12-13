/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
    readonly PUBLIC_WEB3FORMS_ACCESS_KEY?: string;
    readonly SITE_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
