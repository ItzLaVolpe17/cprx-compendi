// Extracts a COPY of the system's LevelDB packs to JSON for reference and cross-checking.
// Usage: node extract-system.mjs <copiedPacksDir> <outDir>
import { extractPack } from "@foundryvtt/foundryvtt-cli";
import fs from "node:fs";
import path from "node:path";

const [src, out] = process.argv.slice(2);
for (const group of fs.readdirSync(src)) {
  for (const pack of fs.readdirSync(path.join(src, group))) {
    const dest = path.join(out, `${group}_${pack}`);
    fs.mkdirSync(dest, { recursive: true });
    await extractPack(path.join(src, group, pack), dest, { log: false });
  }
}
console.log("done");
