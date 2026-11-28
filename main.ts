// Deal Verdict — Black Friday deal finder, hand-in program (Node 22, stdlib only).
//
// It copies the static site (app/) and the screenshots (screenshots/) into the
// output directory and writes dossier.json with the kit's vendored library, so
// the grader can check the entry byte for byte. Outside the grader, set
// MAKEFUN_OUTPUT_DIR to a local folder instead of /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly before touching the output directory, so a broken repo can
// never hand in a half-built entry.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing — the site cannot be handed in.");
}
const shotCount = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((f) => !f.startsWith(".")).length
  : 0;
if (shotCount < 3 || shotCount > 4) {
  throw new Error("expected 3 or 4 screenshots, found " + shotCount + ".");
}

// Start from an empty output directory so a re-run never mixes stale files in.
// Clear only the CONTENTS of the output directory: never remove the output
// directory itself — on the grader it is a mounted directory that cannot be
// removed, and rmSync on it makes the program exit 1.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), shotsDir, { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log("Deal Verdict handed in to " + outDir);
