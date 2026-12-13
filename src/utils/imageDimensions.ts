import sharp from "sharp";

export interface PublicImageDimensions {
    width: number;
    height: number;
}

const dimensionCache = new Map<string, Promise<PublicImageDimensions | null>>();

function getRepoRoot(): string {
    const proc = (globalThis as { process?: { cwd?: () => string } }).process;
    return (proc?.cwd?.() ?? ".").replace(/\/+$/, "");
}

export async function getPublicImageDimensions(
    assetPath: unknown,
): Promise<PublicImageDimensions | null> {
    if (typeof assetPath !== "string" || !assetPath.startsWith("/assets/")) {
        return null;
    }

    const cached = dimensionCache.get(assetPath);
    if (cached) {
        return cached;
    }

    const promise = (async (): Promise<PublicImageDimensions | null> => {
        try {
            const diskPath = `${getRepoRoot()}/public${assetPath}`;
            const meta = await sharp(diskPath).metadata();
            if (!meta.width || !meta.height) {
                return null;
            }
            return { width: meta.width, height: meta.height };
        } catch {
            return null;
        }
    })();

    dimensionCache.set(assetPath, promise);
    return promise;
}
