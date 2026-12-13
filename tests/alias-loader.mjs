import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
);
const srcDir = path.join(rootDir, "src");

function resolveCandidateFile(basePath) {
    const candidates = [
        basePath,
        `${basePath}.ts`,
        `${basePath}.mts`,
        `${basePath}.js`,
        `${basePath}.mjs`,
        path.join(basePath, "index.ts"),
        path.join(basePath, "index.mjs"),
    ];

    for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return pathToFileURL(candidate).href;
        }
    }

    return null;
}

registerHooks({
    resolve(specifier, context, nextResolve) {
        if (specifier.startsWith("@/")) {
            const targetPath = path.join(srcDir, specifier.slice(2));
            const resolvedUrl = resolveCandidateFile(targetPath);
            if (resolvedUrl) {
                return nextResolve(resolvedUrl, context);
            }
        }

        if (
            (specifier.startsWith("./") || specifier.startsWith("../")) &&
            context.parentURL?.startsWith("file://")
        ) {
            const parentPath = fileURLToPath(context.parentURL);
            if (parentPath.startsWith(srcDir)) {
                const targetPath = path.resolve(
                    path.dirname(parentPath),
                    specifier,
                );
                const resolvedUrl = resolveCandidateFile(targetPath);
                if (resolvedUrl) {
                    return nextResolve(resolvedUrl, context);
                }
            }
        }

        return nextResolve(specifier, context);
    },
});
