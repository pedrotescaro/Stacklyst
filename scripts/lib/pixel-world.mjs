import sharp from 'sharp';

/** Colours shared with the plants that are drawn apart from the map. */
export const LEAF = ['#15323c', '#1b4a45', '#256548', '#3a8449', '#5ea44b', '#93c653', '#cfe574'];
export const GRASS = {
  deep: '#3f8a45',
  dark: '#54a34a',
  base: '#5bab4c',
  light: '#63b250',
  sun: '#9ad562',
};
export const PETALS = [
  ['#fffdf2', '#ffd34f'],
  ['#ffd34f', '#e58a2c'],
  ['#ff9dbb', '#fff1b8'],
  ['#8fc6ff', '#fffdf2'],
];

/** Small pixel-art toolkit: flat palettes, hard edges, seeded randomness. */
export const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const cache = new Map();
const rgba = (hex) => {
  if (!cache.has(hex))
    cache.set(
      hex,
      hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16))
    );
  return cache.get(hex);
};
const hash = (x, y, seed) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Smooth value noise, 0–1. */
export function noise(x, y, seed = 1) {
  const ix = Math.floor(x),
    iy = Math.floor(y);
  const ease = (t) => t * t * (3 - 2 * t);
  const fx = ease(x - ix),
    fy = ease(y - iy);
  const top = hash(ix, iy, seed) * (1 - fx) + hash(ix + 1, iy, seed) * fx;
  const bottom = hash(ix, iy + 1, seed) * (1 - fx) + hash(ix + 1, iy + 1, seed) * fx;
  return top * (1 - fy) + bottom * fy;
}

export class Art {
  constructor(width, height, fill) {
    this.width = width;
    this.height = height;
    this.data = new Uint8ClampedArray(width * height * 4);
    if (fill) this.rect(0, 0, width, height, fill);
  }
  alpha(x, y) {
    return x < 0 || y < 0 || x >= this.width || y >= this.height
      ? 0
      : this.data[(y * this.width + x) * 4 + 3];
  }
  set(x, y, hex) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const [r, g, b, a = 255] = rgba(hex);
    this.blend((y * this.width + x) * 4, r, g, b, a);
  }
  blend(i, r, g, b, a) {
    const d = this.data;
    const under = d[i + 3] / 255,
      over = a / 255,
      out = over + under * (1 - over);
    if (!out) return;
    d[i] = (r * over + d[i] * under * (1 - over)) / out;
    d[i + 1] = (g * over + d[i + 1] * under * (1 - over)) / out;
    d[i + 2] = (b * over + d[i + 2] * under * (1 - over)) / out;
    d[i + 3] = out * 255;
  }
  rect(x, y, w, h, hex) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, hex);
  }
  /** Inclusive horizontal and vertical runs. */
  h(x0, x1, y, hex) {
    for (let x = x0; x <= x1; x++) this.set(x, y, hex);
  }
  v(x, y0, y1, hex) {
    for (let y = y0; y <= y1; y++) this.set(x, y, hex);
  }
  line(x0, y0, x1, y1, hex) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++)
      this.set(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, hex);
  }
  ellipse(cx, cy, rx, ry, hex) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.985) this.set(x, y, hex);
  }
  polygon(points, hex) {
    const ys = points.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const cuts = [];
      points.forEach((a, i) => {
        const b = points[(i + 1) % points.length];
        if (a[1] <= y !== b[1] <= y) cuts.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2)
        for (let x = Math.ceil(cuts[i]); x <= cuts[i + 1]; x++) this.set(x, y, hex);
    }
  }
  /** Rows of characters looked up in a palette; "." and unknown stay clear. */
  stamp(x, y, rows, palette) {
    rows.forEach((row, j) =>
      [...row].forEach((key, i) => palette[key] && this.set(x + i, y + j, palette[key]))
    );
  }
  paste(source, x, y) {
    for (let j = 0; j < source.height; j++)
      for (let i = 0; i < source.width; i++) {
        const xx = x + i,
          yy = y + j;
        if (xx < 0 || yy < 0 || xx >= this.width || yy >= this.height) continue;
        const s = (j * source.width + i) * 4;
        if (source.data[s + 3])
          this.blend(
            (yy * this.width + xx) * 4,
            source.data[s],
            source.data[s + 1],
            source.data[s + 2],
            source.data[s + 3]
          );
      }
  }
  /** Every art pixel becomes `scale` screen pixels, so all sprites share one grain. */
  save(file, scale = 2) {
    return sharp(Buffer.from(this.data), {
      raw: { width: this.width, height: this.height, channels: 4 },
    })
      .resize(this.width * scale, this.height * scale, { kernel: 'nearest' })
      .png({ palette: true, colours: 256, dither: 0, compressionLevel: 9 })
      .toFile(file);
  }
}

const LIGHT = [-0.47, -0.7, 0.54];

/**
 * Foliage: overlapping round masses lit from the upper left, then covered in
 * small leaf strokes that follow that light. `palette` runs from outline to sun.
 */
export function canopy(art, blobs, palette, seed, { leaves = 0.2, ragged = 0.42, sun = 0.3 } = {}) {
  const random = rng(seed);
  const { width: w, height: h } = art;
  const top = Math.min(...blobs.map((b) => b[1] - b[3])),
    bottom = Math.max(...blobs.map((b) => b[1] + b[3]));
  const tone = new Int8Array(w * h).fill(-1),
    depth = new Float32Array(w * h).fill(-1);
  const last = palette.length - 1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let best;
      for (const [cx, cy, rx, ry, lift = 0] of blobs) {
        const nx = (x - cx) / rx,
          ny = (y - cy) / ry;
        const d = nx * nx + ny * ny + (noise(x / 2.6, y / 2.6, seed) - 0.5) * ragged;
        if (d > 1) continue;
        const nz = Math.sqrt(1 - Math.max(0, d)),
          z = lift + nz * Math.min(rx, ry);
        if (!best || z > best.z) best = { z, l: nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] };
      }
      if (!best) continue;
      const overall = 1 - (y - top) / (bottom - top);
      const value = 0.2 + best.l * 0.62 + (overall - 0.4) * sun;
      const i = y * w + x;
      depth[i] = best.z;
      tone[i] = Math.max(1, Math.min(last, Math.round(value * last)));
    }
  const base = tone.slice();
  // A mass in front darkens the leaves right behind it.
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (tone[i] < 0) continue;
      for (const [dx, dy] of [
        [0, 1],
        [1, 1],
        [0, 2],
        [1, 0],
      ]) {
        const j = (y + dy) * w + x + dx;
        if (y + dy < h && x + dx < w && depth[j] - depth[i] > 1.6)
          base[i] = Math.max(1, Math.min(base[i], tone[i] - 1));
      }
      art.set(x, y, palette[base[i]]);
    }
  const cells = [...tone.keys()].filter((i) => tone[i] > 0);
  const put = (x, y, t) => {
    if (x >= 0 && y >= 0 && x < w && y < h && tone[y * w + x] > 0)
      art.set(x, y, palette[Math.max(1, Math.min(last, t))]);
  };
  for (let n = 0; n < cells.length * leaves; n++) {
    const i = cells[Math.floor(random() * cells.length)],
      x = i % w,
      y = Math.floor(i / w);
    const t = base[i] + (random() < 0.42 ? 1 : 0),
      flip = random() < 0.5 ? 1 : -1;
    put(x, y, t);
    put(x + flip, y, t);
    put(x - flip, y + 1, t);
    if (random() < 0.5) put(x, y - 1, t);
    put(x, y + 1, t - 2);
    put(x + flip, y + 1, t - 2);
  }
  for (const i of cells) {
    const x = i % w,
      y = Math.floor(i / w);
    const open = (xx, yy) => xx < 0 || yy < 0 || xx >= w || yy >= h || tone[yy * w + xx] < 0;
    if (open(x, y + 1) || open(x + 1, y)) art.set(x, y, palette[0]);
    else if (open(x, y - 1) || open(x - 1, y)) art.set(x, y, palette[1]);
  }
  return (x, y) => x >= 0 && y >= 0 && x < w && y < h && tone[y * w + x] > 0;
}
