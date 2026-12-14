import type { ImageMetadata } from "astro";

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
    "/src/assets/images/**/*.{webp,jpeg,jpg,png,avif}",
    { eager: true },
);

const LOGICAL_PREFIX = "/assets/";
const SOURCE_PREFIX = "/src/assets/images/";

const localImageMap = new Map<string, ImageMetadata>();

for (const [modulePath, mod] of Object.entries(imageModules)) {
    if (modulePath.startsWith(SOURCE_PREFIX) && mod?.default) {
        const logicalPath = `${LOGICAL_PREFIX}${modulePath.slice(SOURCE_PREFIX.length)}`;
        localImageMap.set(logicalPath, mod.default);
    }
}

export function resolveLocalImage(
    src: ImageMetadata | string | null | undefined,
): ImageMetadata | null {
    if (!src) return null;
    if (typeof src !== "string") return src;
    return localImageMap.get(src) ?? null;
}
