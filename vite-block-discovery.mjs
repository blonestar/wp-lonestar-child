import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const ignored = new Set(["node_modules", "dist", "build", "vendor"]);

export function getBlockRoots(themeRoot) {
    const roots = ["blocks/acf", "blocks/native", "blocks/php-only"].map(
        (path) => resolve(themeRoot, path),
    );
    const modulesRoot = resolve(themeRoot, "modules");
    if (!existsSync(modulesRoot)) return roots;

    for (const module of readdirSync(modulesRoot, { withFileTypes: true })) {
        if (!module.isDirectory() || module.name.startsWith(".")) continue;
        for (const path of ["blocks/acf", "blocks/native", "blocks/php-only"]) {
            const candidate = resolve(modulesRoot, module.name, path);
            if (existsSync(candidate)) roots.push(candidate);
        }
    }

    return [...new Set(roots)];
}

export function findBlockDirectories(root) {
    const directories = [];
    if (!existsSync(root)) return directories;

    const walk = (directory) => {
        const entries = readdirSync(directory, { withFileTypes: true });
        if (
            entries.some(
                (entry) =>
                    entry.isFile() &&
                    (entry.name === "block.json" ||
                        entry.name.endsWith(".block.json")),
            )
        ) {
            directories.push(directory);
        }
        for (const entry of entries) {
            if (
                !entry.isDirectory() ||
                entry.name.startsWith(".") ||
                ignored.has(entry.name)
            )
                continue;
            walk(resolve(directory, entry.name));
        }
    };

    walk(root);
    return directories;
}
