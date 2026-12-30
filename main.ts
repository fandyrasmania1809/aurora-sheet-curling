import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");

mkdirSync(output, { recursive: true });
cpSync(join(root, "game"), join(output, "game"), { recursive: true });

const screenshots = join(root, "screenshots");
if (existsSync(screenshots)) {
  cpSync(screenshots, join(output, "screenshots"), { recursive: true });
}

console.log(`Aurora Sheet Curling written to ${output}`);
