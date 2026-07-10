import { existsSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import {
    findBlockDirectories,
    getBlockRoots,
} from "./vite-block-discovery.mjs";

function entryKey(themeRoot, path) {
    return relative(themeRoot, path)
        .replace(/\\/g, "/")
        .replace(/\.[^/.]+$/, "")
        .replace(/[^a-zA-Z0-9/_-]/g, "")
        .replace(/[\\/]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase();
}

function usesFileAssets(directory) {
    const metadataPath = resolve(directory, "block.json");
    if (!existsSync(metadataPath)) return false;
    const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
    return [
        "script",
        "editorScript",
        "viewScript",
        "viewScriptModule",
        "style",
        "editorStyle",
        "viewStyle",
    ].some((field) => {
        const values = Array.isArray(metadata[field])
            ? metadata[field]
            : [metadata[field]];
        return values.some(
            (value) => typeof value === "string" && value.startsWith("file:"),
        );
    });
}

export function getEntryPoints(themeRoot) {
    const entries = { main: resolve(themeRoot, "main.js") };
    for (const root of getBlockRoots(themeRoot)) {
        for (const directory of findBlockDirectories(root)) {
            if (usesFileAssets(directory)) continue;
            const slug = directory.split(/[\\/]/).pop();
            const base = entryKey(themeRoot, directory);
            const js = [
                resolve(directory, `${slug}.js`),
                resolve(directory, "index.js"),
            ].find(existsSync);
            const css = [
                resolve(directory, `${slug}.css`),
                resolve(directory, "style.css"),
            ].find(existsSync);
            if (js) entries[`${base}-js`] = js;
            if (css) entries[`${base}-css`] = css;
        }
    }
    return entries;
}
