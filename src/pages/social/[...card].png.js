import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { create } from "fontkitten";
import sharp from "sharp";
import { posts } from "../../posts";

export function getStaticPaths() {
  return [
    { params: { card: "profile" } },
    ...posts.map(post => ({
      params: { card: post.url.slice(1, -1) },
      props: { post },
    })),
  ];
}

const require = createRequire(import.meta.url);
const face = create(readFileSync(require.resolve(
  "@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2"
)));

// Fontkitten reads the WOFF2 default outlines but cannot vary their weight.
// Thicken the strokes and reserve matching space between letters.
const bold = 155;
const regular = 95;

function glyphs(value) {
  return Array.from(value.normalize("NFC"), char => {
    const code = char.codePointAt(0);
    if (!face.hasGlyphForCodePoint(code)) {
      throw new Error(`Public Sans lacks a glyph for "${char}" in "${value}"`);
    }
    return face.glyphForCodePoint(code);
  });
}

const mint = "#65ecd6";
const white = "#ebf1fa";
const muted = "#9baec5";

// Outline the glyphs so the build doesn't depend on system fonts.
function text(value, x, y, size, color, stroke = bold) {
  const scale = size / face.unitsPerEm;
  let offset = 0;
  const paths = glyphs(value).map(glyph => {
    const path = `<path transform="translate(${offset})" d="${glyph.path.toSVG()}"/>`;
    offset += glyph.advanceWidth + stroke;
    return path;
  });
  return `<g transform="translate(${x} ${y}) scale(${scale} ${-scale})" fill="${color}" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round">${paths.join("")}</g>`;
}

function headline(title) {
  for (let size = 82; size >= 32; size -= 2) {
    const fits = s => {
      const width = glyphs(s).reduce((sum, g) => sum + g.advanceWidth + bold, 0);
      return width * size / face.unitsPerEm <= 830;
    };
    const lines = [];
    for (const word of title.split(/\s+/)) {
      const next = lines.at(-1) + " " + word;
      if (lines.length && fits(next)) lines[lines.length - 1] = next;
      else lines.push(word);
    }
    if (lines.length <= 3 && lines.every(fits)) {
      return lines.map((line, i) => text(line, 72,
        310 + size * (0.34 + 1.1 * (i - (lines.length - 1) / 2)), size, white)).join("");
    }
  }
  throw new Error("Social card title too long: " + title);
}

export async function GET({ props: { post } }) {
  const waves = Array.from({ length: 36 }, (_, i) =>
    `<path d="M ${940 + 9*i} -10 C ${1370 - 4*i} 260 ${710 + 9*i} 320 ${1010 + 10*i} 650"
      stroke="${mint}" stroke-opacity="${0.12 + i * 0.016}" stroke-width="2" fill="none"/>`
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0d121b"/>
    ${waves}
    ${text(">_  ahemery.dev", 72, 92, 30, mint)}
    ${headline(post?.title ?? "Antoine Hémery")}
    <path d="M72 486H830" stroke="#293542" stroke-width="2"/>
    ${text(post ? "Antoine Hémery" : "Principal Software Engineer at Algolia", 72, 542, 30, white)}
    ${text(post ? "Principal Software Engineer at Algolia" : "Search engines and distributed systems", 72, 580, 25, muted, regular)}
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(png, { headers: { "Content-Type": "image/png" } });
}
