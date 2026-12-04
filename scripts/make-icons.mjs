/* Generate the PWA icons as real PNGs, no dependencies.
   Run:  node scripts/make-icons.mjs                        */

import { deflateSync } from "node:zlib";
import { writeFile } from "node:fs/promises";

/* ---------------- PNG encoder ---------------- */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function png(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA

  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------------- drawing ---------------- */

const INK = [0x17, 0x15, 0x0f];
const PAPER = [0xf4, 0xf0, 0xe6];
const ACCENT = [0xdf, 0x4b, 0x1d];

const inRoundRect = (px, py, x, y, w, h, r) => {
  const dx = Math.max(x + r - px, 0, px - (x + w - r));
  const dy = Math.max(y + r - py, 0, py - (y + h - r));
  return dx * dx + dy * dy <= r * r;
};

function render(size, { rounded = true, glyph = 1 } = {}) {
  const SS = 4;
  const out = Buffer.alloc(size * size * 4);

  const pad = rounded ? size * 0.045 : 0;
  const radius = rounded ? size * 0.22 : 0;

  /* 3 × 3 peg holes, centred. glyph scales the spacing between holes. */
  const step = size * 0.19 * glyph;
  const hole = size * 0.057 * glyph;
  const center = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let sumA = 0;
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;

      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const px = x + (sx + 0.5) / SS;
          const py = y + (sy + 0.5) / SS;

          let inside = true;
          if (rounded) {
            inside = inRoundRect(px, py, pad, pad, size - pad * 2, size - pad * 2, radius);
          }
          if (!inside) continue;

          let color = INK;

          for (let row = -1; row <= 1; row++) {
            for (let col = -1; col <= 1; col++) {
              const cx = center + col * step;
              const cy = center + row * step;
              const dx = px - cx;
              const dy = py - cy;
              if (dx * dx + dy * dy <= hole * hole) {
                color = row === 1 && col === 1 ? ACCENT : PAPER;
              }
            }
          }

          sumR += color[0];
          sumG += color[1];
          sumB += color[2];
          sumA += 1;
        }
      }

      const alpha = sumA / (SS * SS);
      const i = (y * size + x) * 4;
      if (alpha > 0) {
        out[i] = Math.round(sumR / sumA);
        out[i + 1] = Math.round(sumG / sumA);
        out[i + 2] = Math.round(sumB / sumA);
        out[i + 3] = Math.round(alpha * 255);
      }
    }
  }

  return png(size, size, out);
}

const dir = new URL("../icons/", import.meta.url);
const jobs = [
  ["icon-192.png", 192, { rounded: true, glyph: 1 }],
  ["icon-512.png", 512, { rounded: true, glyph: 1 }],
  ["icon-maskable-512.png", 512, { rounded: false, glyph: 0.92 }],
  ["apple-touch-icon.png", 180, { rounded: false, glyph: 0.96 }],
  ["favicon-32.png", 32, { rounded: true, glyph: 1 }],
];

for (const [name, size, options] of jobs) {
  await writeFile(new URL(name, dir), render(size, options));
  console.log("wrote", name, `${size}x${size}`);
}
