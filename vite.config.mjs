import { defineConfig } from "vite";
import { resolve } from "node:path";
import { getEntryPoints } from "./vite-entry-points.mjs";

export default defineConfig(({ command }) => ({
    base: command === "serve" ? "/" : "/dist/",
    build: {
        outDir: resolve(import.meta.dirname, "dist"),
        emptyOutDir: true,
        manifest: "manifest.json",
        target: "es2018",
        rolldownOptions: {
            input: getEntryPoints(import.meta.dirname),
            output: {
                entryFileNames: "[name].js",
                chunkFileNames: "[name].js",
                assetFileNames: "[name].[ext]",
            },
        },
    },
    server: {
        host: "localhost",
        port: 3001,
        strictPort: true,
        cors: { origin: /^https?:\/\/(?:[a-z0-9-]+\.)?local(?::\d+)?$/i },
    },
}));
