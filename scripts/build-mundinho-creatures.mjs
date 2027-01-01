/**
 * Enemies, daily chest and signpost of the Mundinho. Each one becomes an editable
 * LibreSprite project; LibreSprite then exports the strips that make up the sheets.
 * Run: node scripts/build-mundinho-creatures.mjs (LIBRESPRITE_BIN overrides the path).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { aseDocument } from './lib/mundinho-pixel-art.mjs';
import {
  CELL,
  CREATURE_ART,
  FRAMES,
  chestFrame,
  creatureFrames,
  signFrame,
} from './lib/mundinho-creatures.mjs';

const run = promisify(execFile);
const libreSprite = process.env.LIBRESPRITE_BIN || 'C:/Program Files/LibreSprite/libresprite.exe';
const projects = 'artifacts/mundinho/libresprite-v2/enemies';
const output = 'public/assets/mundinho';
const scratch = '.tmp/mundinho-creatures';
await Promise.all([projects, scratch].map((dir) => fs.mkdir(dir, { recursive: true })));

/** Saves the frames as a project and returns the strip LibreSprite exports from it. */
async function exported(name, frames) {
  const project = path.resolve(projects, `${name}.ase`);
  const strip = path.resolve(scratch, `${name}.png`);
  await fs.writeFile(
    project,
    aseDocument({ names: [name], frames: frames.map((frame) => [frame]) })
  );
  await run(libreSprite, ['--batch', project, '--sheet', strip, '--sheet-type', 'horizontal']);
  const { width, height } = await sharp(strip).metadata();
  if (width !== frames.length * frames[0].width || height !== frames[0].height)
    throw new Error(`Unexpected LibreSprite export for ${name}: ${width}×${height}`);
  return fs.readFile(strip);
}
const png = { palette: true, colours: 256, dither: 0, compressionLevel: 9 };
/** Two map pixels per art pixel, like the rest of the clearing. */
const doubled = async (strip, file) => {
  const { width, height } = await sharp(strip).metadata();
  await sharp(strip)
    .resize(width * 2, height * 2, { kernel: 'nearest' })
    .png(png)
    .toFile(`${output}/${file}`);
};

const ids = Object.keys(CREATURE_ART);
const strips = await Promise.all(ids.map((id) => exported(id, creatureFrames(id))));
await sharp({
  create: {
    width: CELL * FRAMES,
    height: CELL * ids.length,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite(strips.map((input, row) => ({ input, left: 0, top: row * CELL })))
  .png(png)
  .toFile(`${output}/blue-creatures.png`);
await doubled(
  await exported(
    'chest',
    Array.from({ length: 8 }, (_, i) => chestFrame(i))
  ),
  'chest.png'
);
await doubled(await exported('signpost', [signFrame()]), 'blue-sign.png');
console.log(`LibreSprite exported ${ids.length} enemies, the chest and the signpost.`);
