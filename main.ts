// DompetKeluarga — entry untuk best-household-budget-site-20261126-1457 (Node 22, stdlib saja).
// Situsnya adalah file statis di app/ (HTML, CSS, dan modul ES tanpa build step).
// Program ini menyalin app/ dan screenshots/ ke /output lalu menulis /output/dossier.json
// dengan buildDossier dari vendor/makefun-frontend.ts, seperti starter kit.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas scorer: teks dossier 160 KiB; maksimal 4 screenshot @ 256 KiB;
// app/ maksimal 993 file dan 16 MiB.
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
// Pastikan dossier benar-benar tertulis, agar kegagalan diam-diam ketahuan.
console.log(`dossier.json: ${statSync(dossierPath).size} bytes -> ${dossierPath}`);
