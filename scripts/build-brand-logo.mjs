/**
 * Draws the Stacklyst logo and writes every web asset that carries it.
 *
 *   node scripts/build-brand-logo.mjs <Onest-variable.woff2> [--preview file.png]
 *
 * The mark is the mascot's face, winking, with nothing behind it. Only the icons
 * a system frames by itself (favicon, home screen) put it on a blue tile.
 * "Stacklyst" is Onest 800 with its corners rounded (license:
 * public/brand/OFL-Onest.txt). `--preview` only renders a proof sheet.
 */
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const fontkitModule = require('@pdf-lib/fontkit');
const fontkit = fontkitModule.default ?? fontkitModule;

const BLUE = '#0083fe';
const MARK_HEIGHT = 800;
/** The capitals are centred on the face and the "y" ends level with its box. */
const FONT_SIZE = 620;
const BASELINE = 616;
const TRACKING = -0.026;
const GAP = 180;
const CORNER = 26;

const args = process.argv.slice(2);
const previewAt = args.indexOf('--preview');
const preview = previewAt >= 0 ? args.splice(previewAt, 2)[1] : null;
const [fontFile] = args;
if (!fontFile) throw new Error('Usage: node scripts/build-brand-logo.mjs <Onest-variable.woff2>');

const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => [a[0] / len(a), a[1] / len(a)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/* ── Path model: a contour is a list of cubic segments [p0, c1, c2, p3]. ── */

const line = (a, b) => [a, mix(a, b, 1 / 3), mix(a, b, 2 / 3), b];
const quad = (a, c, b) => [a, mix(a, c, 2 / 3), mix(b, c, 2 / 3), b];
const split = ([a, b, c, d], t) => {
  const ab = mix(a, b, t);
  const bc = mix(b, c, t);
  const cd = mix(c, d, t);
  const abc = mix(ab, bc, t);
  const bcd = mix(bc, cd, t);
  const p = mix(abc, bcd, t);
  return [
    [a, ab, abc, p],
    [p, bcd, cd, d],
  ];
};
const at = (s, t) => split(s, t)[0][3];
const segmentLength = (s) => {
  let total = 0;
  let last = s[0];
  for (let i = 1; i <= 24; i++) {
    const p = at(s, i / 24);
    total += len(sub(p, last));
    last = p;
  }
  return total;
};
const parameterAt = (s, distance) => {
  let total = 0;
  let last = s[0];
  for (let i = 1; i <= 64; i++) {
    const p = at(s, i / 64);
    total += len(sub(p, last));
    if (total >= distance) return i / 64;
    last = p;
  }
  return 1;
};
const startTangent = (s) => unit(sub(s.find((p) => len(sub(p, s[0])) > 0.01) ?? s[3], s[0]));
const endTangent = (s) =>
  unit(sub(s[3], [...s].reverse().find((p) => len(sub(p, s[3])) > 0.01) ?? s[0]));

/** Replaces every hard corner of a contour with a fillet of up to `radius`. */
function soften(contour, radius) {
  const count = contour.length;
  const turn = contour.map((s, i) => {
    const a = endTangent(s);
    const b = startTangent(contour[(i + 1) % count]);
    return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1])));
  });
  // Outer contours run clockwise, so a left turn is an inner corner: keep those tight.
  const inner = contour.map((s, i) => {
    const a = endTangent(s);
    const b = startTangent(contour[(i + 1) % count]);
    return a[0] * b[1] - a[1] * b[0] > 0;
  });
  const lengths = contour.map(segmentLength);
  const corner = (i) => turn[i] > 0.45;
  const cut = (i) => {
    const next = (i + 1) % count;
    const want = radius * (inner[i] ? 0.55 : 1) * Math.tan(Math.min(turn[i], 2.4) / 2);
    return corner(i) ? Math.min(want, lengths[i] * 0.48, lengths[next] * 0.48) : 0;
  };
  const cuts = contour.map((_, i) => cut(i));
  const out = [];
  for (let i = 0; i < count; i++) {
    const previous = (i + count - 1) % count;
    let s = contour[i];
    const endAt = cuts[i] ? parameterAt(s, lengths[i] - cuts[i]) : 1;
    const startAt = cuts[previous] ? parameterAt(s, cuts[previous]) : 0;
    if (endAt < 1) s = split(s, endAt)[0];
    if (startAt > 0) s = split(s, startAt / endAt)[1];
    out.push(s);
    if (cuts[i]) {
      const next = contour[(i + 1) % count];
      const from = s[3];
      const to = split(next, parameterAt(next, cuts[i]))[0][3];
      const reach = (4 / 3) * Math.tan(turn[i] / 4) * (cuts[i] / Math.tan(turn[i] / 2));
      out.push([
        from,
        add(from, endTangent(s), reach),
        add(to, startTangent(split(next, parameterAt(next, cuts[i]))[1]), -reach),
        to,
      ]);
    }
  }
  return out;
}

const bounds = (contours) => {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const s of contours.flat())
    for (let i = 0; i <= 24; i++) {
      const [x, y] = at(s, i / 24);
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
  return box;
};
const place = (contours, scale, dx, dy) =>
  contours.map((c) => c.map((s) => s.map(([x, y]) => [x * scale + dx, y * scale + dy])));
const n = (v) => String(+v.toFixed(1));
const isStraight = ([a, b, c, d]) => {
  const l = len(sub(d, a)) || 1;
  const off = (p) => Math.abs((d[0] - a[0]) * (p[1] - a[1]) - (d[1] - a[1]) * (p[0] - a[0])) / l;
  return off(b) < 0.05 && off(c) < 0.05;
};
const toPath = (contours) =>
  contours
    .map(
      (c) =>
        `M${n(c[0][0][0])} ${n(c[0][0][1])}` +
        c
          .map((s) =>
            isStraight(s)
              ? `L${n(s[3][0])} ${n(s[3][1])}`
              : `C${s
                  .slice(1)
                  .map((p) => `${n(p[0])} ${n(p[1])}`)
                  .join(' ')}`
          )
          .join('') +
        'Z'
    )
    .join('');

/* ── The robot ── */

/*
 * Same drawing as `src/components/home/Bot.tsx`, winking ("> _"). Lines are a
 * little heavier so it holds at 16 px.
 */
const INK = '#07142e';
const EDGE = 48;
const HEAD = {
  band: 'M26 126C26 52 60 20 120 20S214 52 214 126',
  cups: 'M25 108C34.4 108 42 115.6 42 125L42 157C42 166.4 34.4 174 25 174C15.6 174 8 166.4 8 157L8 125C8 115.6 15.6 108 25 108ZM215 108C224.4 108 232 115.6 232 125L232 157C232 166.4 224.4 174 215 174C205.6 174 198 166.4 198 157L198 125C198 115.6 205.6 108 215 108Z',
  shell:
    'M120 56C184 56 212 82 212 140C212 200 184 222 120 222C56 222 28 200 28 140C28 82 56 56 120 56Z',
  shade:
    'M208 108C211 117 212 128 212 140C212 200 184 222 120 222C80 222 54 213 40 192C58 202 82 206 112 206C172 206 206 178 208 108Z',
  screen:
    'M90 96L150 96C173.2 96 192 114.8 192 138L192 146C192 169.2 173.2 188 150 188L90 188C66.8 188 48 169.2 48 146L48 138C48 114.8 66.8 96 90 96Z',
  wink: 'M79 125L96 138L79 151M138 148L166 148',
  open: 'M88 129L88 147M152 129L152 147',
  mouth: 'M110 165Q120 174 130 165',
};
/** Moves absolute path data (every number belongs to an x y pair). */
const move = (d, k, dx, dy) => {
  let index = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (value) => n(value * k + (index++ % 2 ? dy : dx)));
};

/** Where a drawing sits in the box: scale, and the offset of its origin. */
const FACE = { k: 3.46, x: 400 - 120 * 3.46, y: 400 - 118.5 * 3.46 };
const TILED = { k: 3.15, x: 400 - 120 * 3.15, y: 108 };

/** The logo: the whole head. Blue headphones and edge keep it visible on black and on white. */
function drawFace() {
  const at = (d) => move(d, FACE.k, FACE.x, FACE.y);
  return [
    { id: 'band', d: at(HEAD.band), stroke: BLUE, width: 66 },
    { id: 'edge', d: at(HEAD.shell), stroke: BLUE, width: EDGE },
    { id: 'shell', d: at(HEAD.shell), fill: '#ffffff' },
    { id: 'shade', d: at(HEAD.shade), fill: '#cfe2ff' },
    { id: 'screen', d: at(HEAD.screen), fill: INK },
    { id: 'cups', d: at(HEAD.cups), fill: BLUE },
    { id: 'wink', d: at(HEAD.wink), stroke: '#8fd3ff', width: 50 },
    { id: 'mouth', d: at(HEAD.mouth), stroke: '#8fd3ff', width: 26 },
  ];
}

/** The app icon: the robot rising from the bottom edge of a blue tile. */
function drawIcon() {
  const at = (d) => move(d, TILED.k, TILED.x, TILED.y);
  const r = 190;
  const c = r * 0.36;
  const e = MARK_HEIGHT;
  const tile = `M${r} 0L${e - r} 0C${e - c} 0 ${e} ${c} ${e} ${r}L${e} ${e - r}C${e} ${e - c} ${e - c} ${e} ${e - r} ${e}L${r} ${e}C${c} ${e} 0 ${e - c} 0 ${e - r}L0 ${r}C0 ${c} ${c} 0 ${r} 0Z`;
  return [
    { id: 'tile', d: tile, fill: BLUE },
    { id: 'band', d: at(HEAD.band), stroke: INK, width: 56 },
    { id: 'shell', d: at(HEAD.shell), fill: '#ffffff' },
    { id: 'shade', d: at(HEAD.shade), fill: '#cfe2ff' },
    { id: 'screen', d: at(HEAD.screen), fill: INK },
    { id: 'cups', d: at(HEAD.cups), fill: INK },
    { id: 'wink', d: at(HEAD.wink), stroke: '#8fd3ff', width: 46 },
    { id: 'mouth', d: at(HEAD.mouth), stroke: '#8fd3ff', width: 24 },
  ];
}

/** One colour, one path: the head with the face cut out. For the coin and small stamps. */
function drawStamp() {
  const capsule = (x0, y0, x1, y1, r) => {
    const u = unit([x1 - x0, y1 - y0]);
    const v = [-u[1] * r, u[0] * r];
    const q = 1.333;
    const p = (x, y) => `${n(x)} ${n(y)}`;
    return (
      `M${p(x0 + v[0], y0 + v[1])}C${p(x0 + v[0] - u[0] * r * q, y0 + v[1] - u[1] * r * q)} ${p(x0 - v[0] - u[0] * r * q, y0 - v[1] - u[1] * r * q)} ${p(x0 - v[0], y0 - v[1])}` +
      `L${p(x1 - v[0], y1 - v[1])}C${p(x1 - v[0] + u[0] * r * q, y1 - v[1] + u[1] * r * q)} ${p(x1 + v[0] + u[0] * r * q, y1 + v[1] + u[1] * r * q)} ${p(x1 + v[0], y1 + v[1])}Z`
    );
  };
  const band =
    'M15 126C15 44 54 9 120 9C186 9 225 44 225 126L203 126C203 60 172 31 120 31C68 31 37 60 37 126Z';
  // Runs against the shell, which is what cuts it out of the fill.
  const hole =
    'M90 96C66.8 96 48 114.8 48 138L48 146C48 169.2 66.8 188 90 188L150 188C173.2 188 192 169.2 192 146L192 138C192 114.8 173.2 96 150 96Z';
  const eyes =
    capsule(79, 125, 96, 138, 8) + capsule(96, 138, 79, 151, 8) + capsule(138, 148, 166, 148, 8);
  const k = 3.5;
  return move(band + HEAD.cups + HEAD.shell + hole + eyes, k, 400 - 120 * k, 400 - 115.5 * k);
}

/* ── Stacklyst ── */

/** fontkit cannot set the weight of a WOFF2, so its variation data is applied here. */
function lettersAt(bytes, text, weight) {
  const font = fontkit.create(bytes);
  const { _variationProcessor: variation } = Object.assign(fontkit.create(bytes), {
    variationCoords: [weight],
  });
  const glyphs = new Map();
  const corner = (x) => ({ onCurve: true, endContour: true, x, y: 0, copy: () => corner(x) });
  const letters = [...text].map((char) => {
    const glyph = font.glyphForCodePoint(char.codePointAt(0));
    if (!glyphs.has(glyph.id)) {
      const { advanceWidth } = glyph;
      const outline = font._transformedGlyphs[glyph.id];
      const points = [...outline.points, corner(0), corner(advanceWidth), corner(0), corner(0)];
      variation.transformPoints(glyph.id, points);
      const [origin, end] = points.splice(-4);
      outline.points = points;
      // Reading the width cached the regular outline; start from a new glyph.
      font._glyphs = {};
      const xs = points.map((point) => point.x);
      glyphs.set(glyph.id, {
        advance: end.x - origin.x,
        minX: Math.min(...xs),
        commands: font.getGlyph(glyph.id).path.commands,
      });
    }
    return { char, ...glyphs.get(glyph.id) };
  });
  return { letters, unitsPerEm: font.unitsPerEm };
}

function drawLetters(bytes, startX) {
  const font = lettersAt(bytes, 'Stacklyst', 800);
  const scale = FONT_SIZE / font.unitsPerEm;
  const baseline = BASELINE;
  let x = startX;
  return font.letters.map((glyph, index) => {
    const contours = [];
    let current = [];
    let pen = [0, 0];
    const close = () => {
      if (!current.length) return;
      if (len(sub(pen, current[0][0])) > 0.5) current.push(line(pen, current[0][0]));
      contours.push(soften(current, CORNER / scale));
      current = [];
    };
    for (const { command, args: a } of glyph.commands) {
      if (command === 'moveTo') {
        close();
        pen = a;
      } else if (command === 'lineTo') {
        if (len(sub(a, pen)) > 0.5) current.push(line(pen, a));
        pen = a;
      } else if (command === 'quadraticCurveTo') {
        current.push(quad(pen, a.slice(0, 2), a.slice(2)));
        pen = a.slice(2);
      } else if (command === 'closePath') close();
    }
    close();
    if (index === 0) x -= glyph.minX * scale;
    const flipped = contours.map((c) => c.map((s) => s.map(([px, py]) => [px, -py])));
    const placed = place(flipped, scale, x, baseline);
    x += glyph.advance * scale + TRACKING * FONT_SIZE;
    return { char: glyph.char, contours: placed };
  });
}

const mark = drawFace();
const icon = drawIcon();
const stamp = drawStamp();
const letters = drawLetters(new Uint8Array(await fs.readFile(fontFile)), MARK_HEIGHT + GAP);
const inkRight = Math.ceil(bounds(letters.at(-1).contours)[2]);
const inkBottom = Math.max(...letters.map((l) => bounds(l.contours)[3]));
if (inkBottom > MARK_HEIGHT) throw new Error(`Lettering goes below the mark: ${inkBottom}`);
const parts = letters.map((l) => ({ char: l.char, d: toPath(l.contours) }));
const wordPath = parts.map((p) => p.d).join('');

const partMarkup = ({ d, fill, stroke, width }) =>
  stroke
    ? `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="${d}" fill="${fill}"/>`;
const markMarkup = mark.map(partMarkup).join('');
const iconMarkup = icon.map(partMarkup).join('');
/** Without the tile's round corners, for systems that cut the icon themselves. */
const squareMarkup = `<path d="M0 0H${MARK_HEIGHT}V${MARK_HEIGHT}H0Z" fill="${BLUE}"/>${icon
  .slice(1)
  .map(partMarkup)
  .join('')}`;
const viewBox = `0 0 ${MARK_HEIGHT} ${MARK_HEIGHT}`;
const wordmarkBox = `0 0 ${inkRight} ${MARK_HEIGHT}`;
const wordMarkup = (fill) => `<path fill="${fill}" d="${wordPath}"/>`;

if (preview) {
  const put = (x, y, h, body, w = MARK_HEIGHT) =>
    `<svg x="${x}" y="${y}" width="${(h * w) / MARK_HEIGHT}" height="${h}" viewBox="0 0 ${w} ${MARK_HEIGHT}">${body}</svg>`;
  const logo = (x, y, h, fill) => put(x, y, h, markMarkup + wordMarkup(fill), inkRight);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="900">
<rect width="1500" height="900" fill="#000"/><rect y="450" width="750" height="450" fill="${BLUE}"/><rect x="750" y="450" width="750" height="450" fill="#fff"/>
${logo(80, 60, 190, BLUE)}${logo(80, 300, 48, '#fff')}${logo(420, 306, 32, BLUE)}${logo(660, 310, 26, BLUE)}${logo(860, 312, 20, BLUE)}
${put(1020, 300, 48, markMarkup)}${put(1090, 306, 32, markMarkup)}${put(1140, 312, 24, markMarkup)}${put(1180, 316, 16, markMarkup)}
${put(80, 520, 260, markMarkup)}${logo(400, 580, 48, '#fff')}${put(420, 690, 90, `<path d="${stamp}" fill="#fff"/>`)}${put(540, 730, 24, `<path d="${stamp}" fill="#fff"/>`)}
${put(830, 520, 260, markMarkup)}${logo(1150, 560, 48, BLUE)}${logo(1150, 640, 27, '#000')}${put(1150, 720, 90, `<path d="${stamp}" fill="#b77b1b"/>`)}${put(1270, 750, 24, markMarkup)}${put(1310, 754, 16, markMarkup)}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(preview);
  console.log({ inkRight, inkBottom, bytes: wordPath.length + markMarkup.length });
  process.exit(0);
}

const generated =
  '// Generated by scripts/build-brand-logo.mjs. Edit the drawing there, not here.\n';
const partSource = ({ id, d, fill, stroke, width }) =>
  `    { id: '${id}', d: '${d}', ${stroke ? `stroke: '${stroke}', width: ${width}` : `fill: '${fill}'`} },`;

await fs.writeFile(
  'src/lib/brand-geometry.ts',
  `${generated}export interface BrandMarkPart {
  id: string;
  d: string;
  fill?: string;
  stroke?: string;
  width?: number;
}

/** The mark: the mascot's face, winking. Parts are drawn in order. */
export const brandMark: { parts: readonly BrandMarkPart[]; open: string } = {
  parts: [
${mark.map(partSource).join('\n')}
  ],
  /** Both eyes open, drawn like the "wink" part. */
  open: '${move(HEAD.open, FACE.k, FACE.x, FACE.y)}',
};

/** Box shared by the mark and by \`path\`, its one-colour version. */
export const brandGeometry = {
  viewBox: '${viewBox}',
  width: ${MARK_HEIGHT},
  height: ${MARK_HEIGHT},
  path: '${stamp}',
} as const;
`
);
await fs.writeFile(
  'src/lib/brand-wordmark-paths.ts',
  `${generated}/** The full logo is the mark, in the square box on the left, plus these letters. */
export const brandWordmarkPaths = {
  viewBox: '${wordmarkBox}',
  width: ${inkRight},
  height: ${MARK_HEIGHT},
  letters: [
${parts.map((p) => `    {\n      char: '${p.char}',\n      d: '${p.d}',\n    },`).join('\n')}
  ],
} as const;
`
);

const svg = (box, body, attrs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"${attrs}><title>Stacklyst</title>${body}</svg>\n`;
const markSvg = svg(viewBox, markMarkup);
const iconSvg = svg(viewBox, iconMarkup);
const logoSvg = svg(wordmarkBox, markMarkup + wordMarkup(BLUE));

await Promise.all([
  fs.writeFile('public/brand/monogram.svg', markSvg),
  fs.writeFile('public/brand/stamp.svg', svg(viewBox, `<path fill="${BLUE}" d="${stamp}"/>`)),
  fs.writeFile('public/brand/wordmark.svg', logoSvg),
  fs.writeFile('public/brand/wordmark-light.svg', logoSvg),
  fs.writeFile('public/logo.svg', markSvg),
  fs.writeFile('public/logo-light.svg', markSvg),
  fs.writeFile('src/app/icon.svg', iconSvg),
]);

const raster = (source, size) =>
  sharp(Buffer.from(source), { density: 300 }).resize(size, size).png().toBuffer();
const iconPng = await raster(iconSvg, 512);
await Promise.all(
  ['public/logo.png', 'public/logo-light.png', 'src/app/icon.png'].map((file) =>
    fs.writeFile(file, iconPng)
  )
);
await fs.writeFile('public/apple-touch-icon.png', await raster(svg(viewBox, squareMarkup), 180));

// The certificate PDF embeds a raster logo.
await sharp(
  Buffer.from(
    svg(
      wordmarkBox,
      markMarkup + wordMarkup(BLUE),
      ` width="${inkRight / 2}" height="${MARK_HEIGHT / 2}"`
    )
  )
)
  .webp({ lossless: true })
  .toFile('public/brand/stacklyst-logo.webp');

const sizes = [16, 32, 48, 256];
const images = await Promise.all(sizes.map((size) => raster(iconSvg, size)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(sizes[i] % 256, entry);
  header.writeUInt8(sizes[i] % 256, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});
const ico = Buffer.concat([header, ...images]);
await Promise.all(
  ['public/favicon.ico', 'src/app/favicon.ico'].map((file) => fs.writeFile(file, ico))
);
console.log({ mark: viewBox, wordmark: wordmarkBox, bytes: wordPath.length + markMarkup.length });
