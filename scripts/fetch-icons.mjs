/* Download the brand marks used by the drawer.
   Run:  node scripts/fetch-icons.mjs

   Logos come from Simple Icons (CC0). Brand marks are trademarks of
   their owners; see the note in README.md.                                */

import { mkdir, writeFile, access } from "node:fs/promises";
import { APPS } from "../js/apps.js";

const OUT = new URL("../icons/brand/", import.meta.url);
await mkdir(OUT, { recursive: true });

const CUSTOM = new Set(["imo"]); // hand-drawn, not part of Simple Icons
const targets = [...new Set(APPS.map((app) => app.icon))].filter((slug) => !CUSTOM.has(slug));

const current = (slug) =>
  `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/ffffff`;

const legacy = (slug) =>
  `https://unpkg.com/simple-icons@9.21.0/icons/${encodeURIComponent(slug)}.svg`;

async function fetchSvg(url, { forceWhite = false } = {}) {
  const response = await fetch(url, {
    headers: { "user-agent": "pegboard-icon-fetcher" },
  });
  if (!response.ok) return null;
  let svg = await response.text();
  if (!svg.trimStart().startsWith("<svg")) return null;
  if (forceWhite) {
    svg = svg.replace(/<svg\b([^>]*)>/, '<svg$1 fill="#ffffff">');
    svg = svg.replace(/<path\b([^>]*?)\sfill="(?!none)[^"]*"/g, "<path$1");
  }
  return svg;
}

let saved = 0;
let skipped = 0;

for (const slug of targets) {
  const svg =
    (await fetchSvg(current(slug))) || (await fetchSvg(legacy(slug), { forceWhite: true }));

  if (!svg) {
    console.warn(`skip  ${slug} (not found)`);
    skipped += 1;
    continue;
  }

  await writeFile(new URL(`${slug}.svg`, OUT), svg, "utf8");
  saved += 1;
  console.log(`saved ${slug}.svg`);
}

console.log(`\n${saved} downloaded, ${skipped} skipped.`);

/* Keep the hand-made imo mark if it is still on disk. */
try {
  await access(new URL("imo.svg", OUT));
  console.log("kept  imo.svg (custom)");
} catch {
  console.warn("missing icons/brand/imo.svg — restore it from the repo");
}
