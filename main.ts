// Program serah DompetKeluarga: menyalin situs (app/) dan tangkapan layar
// (screenshots/) ke direktori keluaran, lalu menulis dossier.json yang
// dirangkai buildDossier dari vendor/makefun-frontend.ts.
import { cpSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
const dossierPath = join(outDir, "dossier.json");
// buildDossier hands back the dossier bytes (a Uint8Array); write those
// bytes as-is. A string or object would be written as text instead.
if (dossier instanceof Uint8Array) {
  writeFileSync(dossierPath, dossier);
} else {
  const text = typeof dossier === "string" ? dossier : JSON.stringify(dossier, null, 2);
  writeFileSync(dossierPath, text);
}
console.log(`dossier.json: ${statSync(dossierPath).size} bytes -> ${dossierPath}`);
