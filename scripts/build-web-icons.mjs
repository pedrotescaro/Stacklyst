import fs from 'node:fs/promises';
import sharp from 'sharp';
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const mark = await fs.readFile('public/brand/stamp.svg', 'utf8');
const [, width, height] = mark.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
// The site icons come from scripts/build-brand-logo.mjs; this one is for the Expo app.
const side = Math.max(width, height) + 147;
const square = mark.replace(
  /viewBox="[^"]+"/,
  `viewBox="${(width - side) / 2} ${(height - side) / 2} ${side} ${side}"`
);
await sharp(Buffer.from(square))
  .resize(48, 48, { fit: 'contain', background: transparent })
  .png()
  .toFile('apps/mobile/assets/favicon.png');
const path = mark.match(/ d="([^"]+)"/)[1];
const coin = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="21" r="17" fill="#8e5917"/><circle cx="20" cy="19" r="17" fill="#edaf25"/><circle cx="20" cy="19" r="13" fill="#ffda58" stroke="#ffe895" stroke-width="2"/><g transform="translate(${20 - width * 0.009} ${19 - height * 0.009}) scale(0.018)"><path d="${path}" fill="#b77b1b"/></g></svg>`;
await fs.writeFile('public/assets/mundinho/coin.svg', coin);
await sharp(Buffer.from(coin)).resize(32, 32).png().toFile('public/assets/mundinho/coin.png');
console.log('Expo favicon and gold robot coin generated.');
