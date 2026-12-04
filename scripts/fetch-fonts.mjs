/* Download the self-hosted webfonts (latin subset only).
   Run:  node scripts/fetch-fonts.mjs                              */

import { mkdir, writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const cssUrl =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@400..700&display=swap";

const outDir = new URL("../fonts/", import.meta.url);
await mkdir(outDir, { recursive: true });

const css = await (await fetch(cssUrl, { headers: { "user-agent": UA } })).text();

// Split into blocks and keep only the latin subset of each family/weight.
const blocks = css.match(/\/\*\s*([a-z-]+)\s*\*\/\s*@font-face\s*{[^}]+}/g) || [];
const keep = blocks.filter((b) => /\/\*\s*latin\s*\*\//.test(b));
const downloads = [];

for (const block of keep) {
  const family = /font-family:\s*'([^']+)'/.exec(block)?.[1];
  const weight = /font-weight:\s*([^;]+);/.exec(block)?.[1]?.trim();
  const src = /url\((https:[^)]+\.woff2)\)/.exec(block)?.[1];
  if (!family || !src) continue;
  const slug = family.toLowerCase().replace(/\s+/g, "-") + "-" + String(weight).replace(/\s+/g, "-") + "-latin.woff2";
  const res = await fetch(src, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`);
  await writeFile(new URL(slug, outDir), Buffer.from(await res.arrayBuffer()));
  downloads.push(slug);
  console.log("saved", slug);
}

console.log(`\n${downloads.length} font files in fonts/`);
