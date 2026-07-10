import { existsSync, readFileSync } from "node:fs";

for (const file of ["style.css", "functions.php", "dist/manifest.json"]) {
    if (!existsSync(file)) throw new Error(`Missing required release file: ${file}`);
}

const styleVersion = readFileSync("style.css", "utf8").match(/^[\s*]*Version:\s*([^\s]+)/m)?.[1] ?? "";
const packageVersion = JSON.parse(readFileSync("package.json", "utf8")).version;
if (styleVersion !== packageVersion || !/^\d+\.\d+\.\d+$/.test(styleVersion)) {
    throw new Error(`Version mismatch: style.css=${styleVersion} package.json=${packageVersion}`);
}

console.log(`Package contract valid for Lonestar Child ${styleVersion}.`);
