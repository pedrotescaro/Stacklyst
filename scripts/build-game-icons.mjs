/**
 * Draws the icons of the learning trails in the robot's style: solid shapes,
 * round corners and one darker tone, no gloss or outline.
 *
 *   node scripts/build-game-icons.mjs <Onest-variable.woff2> [--preview file.png]
 *
 * Letters are Onest 800, as in the logo (license: public/brand/OFL-Onest.txt).
 * The Python, Java and Rust symbols are simplified from their public logos.
 */
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const fontkitModule = require('@pdf-lib/fontkit');
const fontkit = fontkitModule.default ?? fontkitModule;

const args = process.argv.slice(2);
const previewAt = args.indexOf('--preview');
const preview = previewAt >= 0 ? args.splice(previewAt, 2)[1] : null;
if (!args[0]) throw new Error('Usage: node scripts/build-game-icons.mjs <Onest-variable.woff2>');
const bytes = new Uint8Array(await fs.readFile(args[0]));

const INK = '#07142e';
const n = (value) => String(+value.toFixed(2));

/** Same workaround as build-brand-logo.mjs: fontkit cannot set the weight of a WOFF2. */
function glyph(char) {
  const font = fontkit.create(bytes);
  const { _variationProcessor: variation } = Object.assign(fontkit.create(bytes), {
    variationCoords: [800],
  });
  const source = font.glyphForCodePoint(char.codePointAt(0));
  const width = source.advanceWidth;
  const outline = font._transformedGlyphs[source.id];
  const corner = (x) => ({ onCurve: true, endContour: true, x, y: 0, copy: () => corner(x) });
  const points = [...outline.points, corner(0), corner(width), corner(0), corner(0)];
  variation.transformPoints(source.id, points);
  const [origin, end] = points.splice(-4);
  outline.points = points;
  font._glyphs = {};
  return {
    advance: end.x - origin.x,
    commands: font.getGlyph(source.id).path.commands,
    em: font.unitsPerEm,
  };
}

/** Text centred on (32, cy) with capitals of the given height. */
function letters(text, height, cy, fill) {
  const glyphs = [...text].map(glyph);
  const all = glyphs.flatMap((g) => g.commands.flatMap((c) => c.args.filter((_, i) => i % 2)));
  const top = Math.max(...all);
  const bottom = Math.min(...all);
  const k = height / (top - bottom);
  const tight = -0.03 * glyphs[0].em;
  let x = 0;
  const placed = glyphs.map((g) => {
    const at = x;
    x += g.advance + tight;
    return { g, at };
  });
  const xs = placed.flatMap(({ g, at }) =>
    g.commands.flatMap((c) => c.args.filter((_, i) => i % 2 === 0).map((v) => v + at))
  );
  const middle = (Math.min(...xs) + Math.max(...xs)) / 2;
  const name = {
    moveTo: 'M',
    lineTo: 'L',
    quadraticCurveTo: 'Q',
    bezierCurveTo: 'C',
    closePath: 'Z',
  };
  const d = placed
    .flatMap(({ g, at }) =>
      g.commands.map(
        ({ command, args: a }) =>
          name[command] +
          a
            .map((v, i) =>
              i % 2 ? n(cy - (v - (top + bottom) / 2) * k) : n(32 + (v + at - middle) * k)
            )
            .join(' ')
      )
    )
    .join('');
  return `<path fill="${fill}" stroke="${fill}" stroke-width="1" stroke-linejoin="round" d="${d}"/>`;
}

/** The tile, with the soft shadow that also runs under the robot's face. */
const tile = (color, shade) =>
  `<path fill="${color}" d="M18 2H46C56 2 62 8 62 18V46C62 56 56 62 46 62H18C8 62 2 56 2 46V18C2 8 8 2 18 2Z"/>` +
  `<path fill="${shade}" d="M62 41V46C62 56 56 62 46 62H18C9.500 62 4 57.700 2.500 50.500C14 57.500 48 60 62 41Z"/>`;

const python = (body, light) => {
  // Two halves that mirror each other around the centre.
  const half =
    'M31 12C23 12 21.500 15.500 21.500 19V24H32.500V26H17C12.500 26 10 29.500 10 34.500C10 40 12.500 43.500 16.500 43.500H20.500V38.500C20.500 34.500 23.500 31.500 27.500 31.500H37C40.500 31.500 42.500 29 42.500 26V19C42.500 14.500 39 12 31 12Z';
  return (
    `<g transform="translate(0 -1.500)"><path fill="${body}" d="${half}"/><circle cx="27" cy="18.500" r="2.300" fill="#3776ab"/>` +
    `<g transform="rotate(180 32 33.500)"><path fill="${light}" d="${half}"/><circle cx="27" cy="18.500" r="2.300" fill="#3776ab"/></g></g>`
  );
};
const line = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const teeth = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
  const p = (r) => `${n(32 + Math.cos(a) * r)} ${n(31 + Math.sin(a) * r)}`;
  return `M${p(17)}L${p(20)}`;
}).join('');

const languages = {
  JS: tile('#ffd42e', '#f2b705') + letters('JS', 25, 32, INK),
  TS: tile('#3178c6', '#245fa3') + letters('TS', 25, 32, '#fff'),
  PYTHON: tile('#3776ab', '#2a5f8d') + python('#fff', '#ffd43b'),
  RUST:
    tile('#f0683a', '#cf4d22') +
    `<circle cx="32" cy="31" r="15.500" fill="none" stroke="#fff" stroke-width="4"/>` +
    line(teeth, '#fff', 5) +
    letters('R', 14, 31, '#fff'),
  GO: tile('#00add8', '#0089ae') + letters('Go', 25, 32, '#fff'),
  JAVA:
    tile('#e8453c', '#c22f28') +
    `<path fill="#fff" d="M16 29H42V38C42 45 37 49 29 49C21 49 16 45 16 38Z"/>` +
    line('M42 32H45C48 32 50 34 50 36.500C50 39 48 41 45 41H42', '#fff', 4) +
    line('M25 22C22 19 28 16.500 25 13M34 22C31 19 37 16.500 34 13', '#fff', 4),
};

const flame = {
  body: 'M34 6C36 16 51 23 51 40C51 51.500 43 59 32 59C21 59 13 51.500 13 40C13 32 17 27.500 20 21C22 23.500 23.500 25.500 26 28C31 22 33 15 34 6Z',
  shade:
    'M49 31C50.300 33.700 51 36.700 51 40C51 51.500 43 59 32 59C24.500 59 18.500 55.500 15.400 50C28 56.500 47 52 49 31Z',
  core: 'M33 35C35 39.500 41 41.500 41 48C41 52.500 37.300 55.500 32.300 55.500C27.300 55.500 23.500 52.500 23.500 48C23.500 44.500 25.500 42.500 27 40C28 41 29 41.700 30 42.500C31.800 40.500 32.800 38 33 35Z',
};
const bolt = {
  body: 'M37 7L14 35.500H28.500L25 57L50 27.500H35.500Z',
  shade: 'M50 27.500L25 57L26.900 45.300L41.900 27.500Z',
};

const circle = (r) => `M32 ${32 - r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0 ${-2 * r}Z`;

const symbols = {
  flame: [
    { d: flame.body, fill: '#ff8a1f', round: 5 },
    { d: flame.shade, fill: '#ee6a0c', round: 5 },
    { d: flame.core, fill: '#ffd84a', round: 2 },
  ],
  bolt: [
    { d: bolt.body, fill: '#ffd02e', round: 6 },
    { d: bolt.shade, fill: '#f7ad14', round: 6 },
  ],
  heart: [
    {
      d: 'M32 57C12 43 6 33 6 22.500C6 14 12.500 8 20 8C25 8 29.500 10.500 32 15C34.500 10.500 39 8 44 8C51.500 8 58 14 58 22.500C58 33 52 43 32 57Z',
      fill: '#ff4d67',
      round: 5,
    },
    {
      d: 'M58 22.500C58 33 52 43 32 57C22 50 15.500 44 11.300 38.400C27 46 50 42 55.600 14.600C57.200 16.800 58 19.500 58 22.500Z',
      fill: '#d92c49',
      round: 5,
    },
    {
      d: 'M14.500 21.500a4.500 4.500 0 1 1 9 0a4.500 4.500 0 1 1 -9 0Z',
      fill: '#ffb8c4',
      round: 0,
    },
  ],
  target: [
    { d: circle(27), fill: '#1fc98a', round: 0 },
    {
      d: 'M57 22C60 40 44 53 26 52C19 51.600 13 49 8.500 45.200C13.200 53.500 22 59 32 59C46.900 59 59 46.900 59 32C59 28.500 58.300 25.100 57 22Z',
      fill: '#12a56e',
      round: 0,
    },
    { d: circle(17), fill: '#ffffff', round: 0 },
    { d: circle(8.5), fill: '#1fc98a', round: 0 },
  ],
  potion: [
    {
      d: 'M25 24V12H39V24C49 27 55 34 55 42.5C55 52.5 47 59 32 59C17 59 9 52.5 9 42.5C9 34 15 27 25 24Z',
      fill: '#a9cdf0',
      round: 5,
    },
    {
      d: 'M13 38H51C51.7 39.5 52 41 52 42.5C52 50.5 45 56 32 56C19 56 12 50.5 12 42.5C12 41 12.3 39.5 13 38Z',
      fill: '#a35bff',
      round: 3,
    },
    {
      d: 'M51 38C51.7 39.5 52 41 52 42.5C52 50.5 45 56 32 56C25 56 20 54.5 16.5 51.5C30 54 44 52 47 38Z',
      fill: '#8238e0',
      round: 3,
    },
    {
      d: 'M25 8H39V13H25Z',
      fill: '#c98343',
      round: 5,
    },
    {
      d: 'M19 43.5a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z',
      fill: '#e3ccff',
      round: 0,
    },
  ],
};
const symbolMarkup = (parts) =>
  parts
    .map(
      ({ d, fill, round }) =>
        `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="${round}" stroke-linejoin="round"/>`
    )
    .join('');
const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body.replace(/(\.\d*?)0+(?=\D)/g, '$1').replace(/\.(?=\D)/g, '')}</svg>`;

if (preview) {
  const icons = [...Object.values(languages), ...Object.values(symbols).map(symbolMarkup)];
  const row = (y, size, step) =>
    icons
      .map(
        (body, i) =>
          `<svg x="${30 + i * step}" y="${y}" width="${size}" height="${size}" viewBox="0 0 64 64">${body}</svg>`
      )
      .join('');
  const all = row(30, 130, 160) + row(190, 28, 160) + row(240, 20, 160);
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="580"><rect width="1320" height="290" fill="#000"/><rect y="290" width="1320" height="290" fill="#fff"/>${all}<g transform="translate(0 290)">${all}</g></svg>`;
  await sharp(Buffer.from(sheet)).png().toFile(preview);
  process.exit(0);
}

const markup = Object.entries(languages).map(([id, body]) => [
  id,
  svg(body).replace(/^<svg[^>]*>|<\/svg>$/g, ''),
]);
await fs.writeFile(
  'src/lib/game-icons.ts',
  `// Generated by scripts/build-game-icons.mjs. Edit the drawings there, not here.
/* Every icon is drawn in a 64 × 64 box. */

export const languageIcons = {
${markup.map(([id, body]) => `  ${id}: '${body}',`).join('\n')}
} as const;

export interface GameIconPart {
  d: string;
  fill: string;
  /** Width of the same-colour stroke that rounds the corners. */
  round: number;
}

export const gameIcons: Record<'flame' | 'bolt' | 'heart' | 'target' | 'potion', readonly GameIconPart[]> = ${JSON.stringify(symbols, null, 2)};
`
);
await Promise.all(
  Object.entries(languages).map(([id, body]) =>
    fs.writeFile(`public/assets/mundinho/${id.toLowerCase()}.svg`, `${svg(body)}\n`)
  )
);
