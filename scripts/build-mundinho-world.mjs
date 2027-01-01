/**
 * Draws the Mundinho clearing: ground, trees, cottage, rocks, sign and the
 * forest around it. Everything is painted on one grid (1 art pixel = 2 map
 * pixels, the same grain as the player sprite). Positions, frames and
 * collisions come from src/lib/mundinho/geometry.json. After moving the pond, run
 * it with --pond to print the collision strips that match the painted water.
 * It also draws the battlefield, the arena, the ways down and the tall grass.
 *
 *   node scripts/build-mundinho-world.mjs
 */
import fs from 'node:fs';
import { Art, canopy, GRASS, LEAF, noise, rng, PETALS } from './lib/pixel-world.mjs';

const OUT = 'public/assets/mundinho/blue-';
const geometry = JSON.parse(fs.readFileSync('src/lib/mundinho/geometry.json', 'utf8'));
const layout = JSON.parse(
  fs.readFileSync('scripts/mundinho-sprites/data/forest-layout.json', 'utf8')
);

const LEAF_WARM = ['#1c3a37', '#27563f', '#3b7443', '#5c9446', '#86b34b', '#b7d158', '#e6ee86'];
const PINE = ['#0e2735', '#123d42', '#1a5549', '#276f4f', '#43905a', '#79b96a'];
const BLOSSOM = ['#5a2b52', '#8d3f70', '#c25f90', '#e487ae', '#f6b0c8', '#ffd6df', '#fff4f1'];
const BARK = ['#35222d', '#57363a', '#7f5140', '#a9754c', '#cfa267'];
const STONE = ['#2a3148', '#465069', '#6b7690', '#97a3b6', '#c7d0d9', '#edf1f0'];
const SHADOW = '#12353a59';
const BLADE = '#7cc659';

/* ── Trees ── */
function trunk(art, x, top, bottom, half) {
  for (let y = top; y <= bottom; y++) {
    const flare = Math.max(0, y - (bottom - 5)) ** 1.5 * 0.42;
    const left = Math.round(x - half - flare),
      right = Math.round(x + half + flare * 0.9);
    for (let xx = left; xx <= right; xx++) {
      const t = (xx - left) / Math.max(1, right - left);
      const grain = noise(xx * 0.9, y / 3.4, 7) - 0.5;
      const v = t < 0.12 || t > 0.9 ? 0 : t < 0.36 ? 3 + (grain > 0.18) : t < 0.62 ? 2 : 1;
      art.set(xx, y, BARK[Math.max(0, Math.round(v + (grain < -0.24 ? -1 : 0)))]);
    }
  }
  // The crown shades the top of the trunk.
  for (let y = top; y < top + 5; y++)
    for (let xx = x - half - 1; xx <= x + half + 1; xx++)
      if (art.alpha(xx, y)) art.set(xx, y, '#22202e8c');
}
function blades(art, spots, colors = [GRASS.deep, BLADE]) {
  for (const [x, y] of spots) {
    art.set(x, y, colors[0]);
    art.set(x, y - 1, colors[1]);
    art.set(x + 1, y, colors[0]);
    art.set(x + 2, y - 1, colors[1]);
    art.set(x + 2, y, colors[0]);
  }
}
function roundTree(seed, palette = LEAF, fruit) {
  const art = new Art(88, 80),
    random = rng(seed * 97 + 5),
    x = 39,
    between = (a, b) => a + random() * (b - a);
  art.ellipse(x + 2, 76, 15, 3.4, SHADOW);
  trunk(art, x, 54, 77, 3);
  const w = between(22, 25.5),
    h = between(19, 22.5),
    cy = 64 - h;
  const blobs = [
    [x, cy, w * 0.82, h * 0.86, 0],
    [x - w * 0.56, cy + h * 0.34, w * 0.5, h * 0.46, 5],
    [x + w * 0.55, cy + h * 0.32, w * 0.5, h * 0.46, 4],
    [x + between(-3, 3), cy + h * 0.52, w * 0.56, h * 0.44, 8],
    [x - w * 0.4, cy - h * 0.28, w * 0.52, h * 0.5, 6],
    [x + w * 0.42, cy - h * 0.26, w * 0.5, h * 0.48, 5],
    [x + between(-4, 4), cy - h * 0.55, w * 0.5, h * 0.46, 8],
    [x + between(-3, 3), cy + between(-1, 2), w * 0.44, h * 0.42, 13],
  ];
  const inside = canopy(art, blobs, palette, seed * 31 + 3);
  if (fruit)
    for (let i = 0, placed = 0; i < 200 && placed < 9; i++) {
      const fx = Math.round(x + between(-w, w) * 0.8),
        fy = Math.round(cy + between(-h, h) * 0.75);
      if (
        ![
          [-2, 0],
          [3, 0],
          [0, -2],
          [0, 3],
        ].every(([a, b]) => inside(fx + a, fy + b))
      )
        continue;
      art.stamp(fx, fy, ['ab', 'bc'], { a: '#ff9b83', b: '#e2483f', c: '#9c2742' });
      placed++;
    }
  blades(art, [
    [x - 9, 78],
    [x + 7, 78],
    [x - 4, 79],
  ]);
  return art;
}
function pine(seed) {
  const art = new Art(88, 80),
    random = rng(seed * 53 + 11),
    x = 39;
  art.ellipse(x + 3, 76, 16, 3.4, SHADOW);
  trunk(art, x, 66, 77, 2);
  const tiers = 5,
    height = 58 + Math.floor(random() * 5),
    peak = 72 - height;
  for (let t = tiers - 1; t >= 0; t--) {
    const foot = peak + ((t + 1) / tiers) ** 0.92 * height,
      crest = t ? peak + (t / tiers) ** 0.92 * height - 9 : peak,
      half = 6 + t * 2.9 + random();
    for (let dx = -Math.ceil(half); dx <= half; dx++) {
      const u = Math.abs(dx) / half;
      // Boughs hang in pointed tips.
      const tooth = 3 - Math.abs(((((dx + 60 + t * 2) % 5) + 5) % 5) - 2) * 1.6;
      const start = Math.round(crest + u ** 0.92 * (foot - crest - 3)),
        end = Math.round(foot - u * 2.4 + tooth * 0.75);
      for (let y = start; y <= end; y++) {
        const down = (y - start) / Math.max(1, end - start);
        const needle = noise((dx + 90) / 1.25 + y * 0.35, y / 2.6, seed + t);
        let v = 2.2 - (dx / half) * 1.15 + (down - 0.45) * 1.5 + (needle - 0.5) * 2.2;
        if (y > end - 1) v = 0;
        else if (y === start) v = Math.min(v, 1.4);
        art.set(x + dx, y, PINE[Math.max(0, Math.min(5, Math.round(v)))]);
      }
    }
  }
  // Each tier shades the one below it.
  for (let t = 1; t < tiers; t++) {
    const y0 = Math.round(peak + (t / tiers) ** 0.92 * height);
    for (let dx = -14; dx <= 14; dx++)
      for (let y = y0; y < y0 + 4; y++)
        if (art.alpha(x + dx, y) === 255 && Math.abs(dx) < 4 + t * 2.7 && (dx + y) % 2 === 0)
          art.set(x + dx, y, '#0e273566');
  }
  blades(art, [
    [x - 7, 78],
    [x + 6, 78],
  ]);
  return art;
}

/* ── Cottage: walls on x 14–76, y 45–78, like its collision box ── */
function cottage() {
  const art = new Art(88, 80);
  const wall = ['#8f6f63', '#cdb08c', '#ecd8b0', '#fbeecd'];
  const beam = ['#3b2630', '#6b4238', '#96613f', '#c08a55'];
  const roof = ['#14204f', '#1b3a8c', '#1f58c4', '#2f7ff0', '#6db1ff', '#c3e2ff'];
  art.polygon(
    [
      [10, 74],
      [82, 74],
      [86, 78],
      [80, 79],
      [8, 79],
    ],
    SHADOW
  );

  // Chimney, behind the roof.
  art.rect(62, 2, 11, 20, STONE[0]);
  for (let y = 5; y < 22; y += 3)
    for (let x = 63 - ((y / 3) % 2 < 1 ? 0 : 2); x < 72; x += 4) {
      const from = Math.max(63, x),
        to = Math.min(71, x + 2);
      if (to < from) continue;
      art.h(from, to, y, STONE[from < 67 ? 4 : 3]);
      art.h(from, to, y + 1, STONE[from < 67 ? 3 : 2]);
    }
  art.rect(61, 2, 13, 3, STONE[1]);
  art.h(61, 73, 2, STONE[4]);
  art.rect(64, 1, 7, 1, STONE[0]);

  // Plaster and timber front.
  art.rect(14, 42, 63, 36, beam[0]);
  art.rect(15, 42, 61, 32, wall[2]);
  for (let y = 42; y < 74; y++)
    for (let x = 15; x < 76; x++) {
      const n = noise(x / 5, y / 3, 21);
      if (n > 0.68) art.set(x, y, wall[3]);
      else if (n < 0.2) art.set(x, y, '#e0c89d');
      if (x > 68) art.set(x, y, '#8f6f6340');
    }
  for (const x of [15, 33, 55, 73]) {
    art.rect(x, 42, 3, 32, beam[1]);
    art.v(x, 42, 73, beam[3]);
    art.v(x + 2, 42, 73, beam[0]);
  }
  art.rect(15, 49, 61, 2, beam[2]);
  art.h(15, 75, 49, beam[3]);
  art.h(15, 75, 51, beam[0]);
  // Stone footing.
  art.rect(14, 73, 63, 5, STONE[1]);
  for (let row = 0; row < 2; row++)
    for (let x = 15 - row * 3; x < 76; x += 6) {
      const from = Math.max(15, x),
        to = Math.min(75, x + 4);
      art.h(from, to, 74 + row * 2, STONE[4]);
      art.h(from, to, 75 + row * 2, STONE[(x + row) % 4 ? 2 : 3]);
    }

  // Windows, lit from inside.
  for (const x of [20, 59]) {
    art.rect(x - 1, 54, 13, 13, beam[0]);
    art.rect(x, 55, 11, 11, beam[2]);
    art.rect(x + 1, 56, 9, 9, '#f8b84e');
    art.rect(x + 1, 56, 9, 5, '#ffd977');
    art.polygon(
      [
        [x + 1, 56],
        [x + 5, 56],
        [x + 1, 61],
      ],
      '#fff3c0'
    );
    art.v(x + 5, 56, 64, beam[1]);
    art.h(x + 1, x + 9, 60, beam[1]);
    art.h(x, x + 10, 55, beam[3]);
    // Flower box.
    art.rect(x - 2, 66, 15, 4, beam[0]);
    art.rect(x - 1, 67, 13, 2, beam[2]);
    art.h(x - 1, x + 11, 67, beam[3]);
    for (let i = 0; i < 7; i++) {
      art.set(x - 1 + i * 2, 66, LEAF[3]);
      art.set(x + i * 2, 66, LEAF[4]);
      art.set(x - 1 + i * 2, 65 - (i % 2), ['#ff8fb0', '#fff4f1', '#ffd34f'][i % 3]);
      art.set(x + i * 2, 65, i % 2 ? LEAF[4] : '#e4587f');
    }
  }

  // Arched door, step and lamp.
  art.rect(38, 57, 15, 21, beam[0]);
  art.rect(40, 55, 11, 2, beam[0]);
  art.rect(39, 58, 13, 19, beam[1]);
  art.rect(41, 56, 9, 2, beam[1]);
  art.rect(40, 59, 11, 18, '#a85f3a');
  art.rect(42, 57, 7, 2, '#a85f3a');
  for (const x of [40, 44, 48]) {
    art.v(x, 59, 76, '#cf8350');
    art.v(x + 2, 58, 76, '#7e4232');
  }
  art.rect(43, 60, 5, 5, beam[0]);
  art.rect(44, 61, 3, 3, '#ffd977');
  art.set(44, 61, '#fff3c0');
  art.rect(49, 68, 1, 2, '#ffe08a');
  art.rect(36, 77, 19, 2, STONE[3]);
  art.h(36, 54, 77, STONE[5]);

  // Roof: overlapping rounded slates, lit from the upper left.
  const shingles = (inside, x0, x1, y0, y1, dim) => {
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        if (!inside(x, y)) continue;
        const row = Math.floor((y - y0) / 5),
          ry = (y - y0) % 5,
          sx = (x + (row % 2) * 3 + 60) % 6,
          id = Math.floor((x + (row % 2) * 3 + 60) / 6);
        const n = noise(id * 3.7, row * 5.3, 9);
        let v = 2 + (n > 0.62 ? 1 : 0) - (n < 0.2 ? 1 : 0);
        if (ry === 0) v = 1;
        else if (ry === 1 && sx > 0 && sx < 4) v += 1;
        if (sx === 5) v = 1;
        if (ry === 4 && (sx === 0 || sx === 4)) v = 1;
        if (ry === 2 && sx === 1 && n > 0.45) v = 4;
        art.set(
          x,
          y,
          roof[Math.max(0, Math.min(5, dim && dim(x, y) ? Math.min(v, Math.max(1, v - 1)) : v))]
        );
      }
  };
  const edge = (y) => ({ l: 17 - (y - 9) * 0.27, r: 74 + (y - 9) * 0.27 });
  art.polygon(
    [
      [16, 7],
      [75, 7],
      [86, 48],
      [5, 48],
    ],
    roof[0]
  );
  shingles(
    (x, y) => x > edge(y).l && x < edge(y).r,
    4,
    86,
    9,
    45,
    (x, y) => x > edge(y).r - 12 - (y % 3)
  );
  art.rect(16, 7, 60, 3, roof[1]);
  art.h(16, 75, 7, roof[5]);
  art.h(16, 75, 8, roof[4]);
  for (let x = 20; x < 75; x += 7) art.v(x, 7, 9, roof[1]);
  for (let y = 10; y < 46; y++) {
    art.set(Math.round(edge(y).l), y, roof[4]);
    art.set(Math.round(edge(y).l) + 1, y, roof[3]);
  }
  art.h(6, 85, 46, beam[3]);
  art.h(6, 85, 47, beam[1]);
  art.h(7, 84, 48, beam[0]);
  for (let y = 49; y < 52; y++) art.h(18, 72, y, '#3b263059');

  // Front gable over the door.
  const gable = (y) => (y - 19) * 1.02;
  for (let y = 24; y <= 49; y++)
    for (let x = Math.ceil(45.5 - gable(y) + 4); x <= 45.5 + gable(y) - 4; x++) {
      art.set(x, y, noise(x / 5, y / 3, 4) > 0.64 ? wall[3] : wall[2]);
      if (x > 45.5 + gable(y) - 8) art.set(x, y, '#8f6f6350');
    }
  art.v(45, 25, 31, beam[1]);
  art.v(46, 25, 31, beam[2]);
  art.h(18, 73, 48, beam[3]);
  art.h(18, 73, 49, beam[1]);
  art.h(18, 73, 50, beam[0]);
  art.ellipse(45.5, 38.5, 6, 6, beam[0]);
  art.ellipse(45.5, 38.5, 5, 5, beam[2]);
  art.ellipse(45.5, 38.5, 3.7, 3.7, '#ffd977');
  art.rect(42, 40, 8, 2, '#f8b84e');
  art.line(43, 37, 45, 35, '#fff3c0');
  art.v(45, 35, 42, beam[1]);
  art.h(42, 49, 38, beam[1]);
  for (let y = 17; y <= 50; y++) {
    const half = gable(y + 2);
    for (let i = 0; i < 6; i++) {
      art.set(Math.round(45.5 - half - 1 + i), y, roof[[0, 5, 4, 3, 2, 0][i]]);
      art.set(Math.round(45.5 + half + 1 - i), y, roof[[0, 3, 3, 2, 1, 0][i]]);
    }
  }
  art.rect(44, 17, 4, 3, roof[4]);
  art.h(44, 47, 16, roof[0]);
  art.h(44, 46, 17, roof[5]);

  // Climbing ivy on the left corner.
  canopy(
    art,
    [
      [17, 70, 5, 6],
      [16, 61, 4, 7, 1],
      [19, 54, 3.4, 4, 2],
    ],
    LEAF,
    88,
    { leaves: 0.3 }
  );
  canopy(
    art,
    [
      [75, 74, 5, 4],
      [70, 76, 4, 3, 2],
    ],
    LEAF,
    90,
    { leaves: 0.3 }
  );
  for (const [x, y] of [
    [15, 58],
    [18, 66],
    [73, 73],
    [77, 75],
  ]) {
    art.set(x, y, '#fff4f1');
    art.set(x + 1, y, '#ff8fb0');
  }
  return art;
}

/* ── Rocks: 32×16 frames ── */
function rock(frame) {
  const art = new Art(32, 16);
  art.ellipse(17, 14, 11, 2, SHADOW);
  const masses = frame
    ? [
        [14, 8, 7.5, 7, 0],
        [21, 11, 5.4, 4.4, 2],
        [9.5, 12, 3.6, 3, 3],
      ]
    : [
        [17, 8.5, 9, 6.6, 0],
        [11, 11.5, 4.6, 3.6, 3],
      ];
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 32; x++) {
      let best;
      for (const [cx, cy, rx, ry, lift] of masses) {
        const nx = (x - cx) / rx,
          ny = (y - cy) / ry,
          d = Math.abs(nx) ** 2.5 + Math.abs(ny) ** 2.5;
        if (d > 1 || y > 14) continue;
        const z = lift + Math.sqrt(1 - d) * ry;
        // Broad facets instead of a smooth ball.
        const fx = Math.round(nx * 2.2) / 2.2,
          fy = Math.round((ny + nx * 0.25) * 2) / 2;
        if (!best || z > best.z) best = { z, d, l: 2.75 - fx * 1.15 - fy * 1.75 };
      }
      if (!best) continue;
      const v = best.d > 0.8 && y > 6 ? 0 : best.l + (noise(x / 1.7, y / 1.7, frame + 3) - 0.5);
      art.set(x, y, STONE[Math.max(0, Math.min(5, Math.round(v)))]);
    }
  const moss = frame
    ? [
        [11, 3],
        [12, 2],
        [13, 2],
        [14, 3],
        [20, 8],
      ]
    : [
        [17, 2],
        [18, 2],
        [19, 3],
        [20, 3],
        [21, 4],
      ];
  for (const [x, y] of moss) {
    art.set(x, y, LEAF[5]);
    art.set(x, y + 1, LEAF[4]);
    art.set(x + 1, y + 1, LEAF[3]);
  }
  blades(
    art,
    frame
      ? [
          [6, 15],
          [24, 15],
        ]
      : [
          [7, 15],
          [25, 15],
        ]
  );
  return art;
}

/* ── Ground ── */
const W = 512,
  H = 384;
/** An uneven oval that stays inside the pond's collision box. */
function pond() {
  return Float32Array.from({ length: W * H }, (_, i) => {
    const x = i % W,
      y = Math.floor(i / W),
      angle = Math.atan2(y - 287, x - 437);
    const reach = 0.88 + noise(Math.cos(angle) * 1.7 + 5, Math.sin(angle) * 1.7 + 5, 47) * 0.2;
    return (Math.abs(x - 437) / 41) ** 2.3 + (Math.abs(y - 287) / 37) ** 2.3 < reach ? 1 : 0;
  });
}
function mask(kind, seed) {
  let field = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      field[y * W + x] = y < 360 && layout.terrain[y >> 3][x >> 3] === kind ? 1 : 0; // The road ends under the crowns at the bottom of the map.
  for (let pass = 0; pass < 3; pass++)
    for (const [dx, dy] of [
      [1, 0],
      [0, 1],
    ]) {
      const next = new Float32Array(W * H);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          let sum = 0;
          for (let k = -4; k <= 4; k++) {
            const xx = Math.max(0, Math.min(W - 1, x + dx * k)),
              yy = Math.max(0, Math.min(H - 1, y + dy * k));
            sum += field[yy * W + xx];
          }
          next[y * W + x] = sum / 9;
        }
      field = next;
    }
  return field.map((v, i) => {
    const x = i % W,
      y = Math.floor(i / W);
    return v >
      0.46 + (noise(x / 9, y / 9, seed) - 0.5) * 0.22 + (noise(x / 3, y / 3, seed) - 0.5) * 0.1
      ? 1
      : 0;
  });
}
/** Steps from each filled pixel to the nearest empty one. */
function inset(shape, limit = 40) {
  const steps = new Uint8Array(W * H).fill(limit);
  let front = [];
  shape.forEach((v, i) => {
    if (!v) {
      steps[i] = 0;
      front.push(i);
    }
  });
  for (let d = 1; d < limit && front.length; d++) {
    const next = [];
    for (const i of front)
      for (const j of [i - 1, i + 1, i - W, i + W])
        if (j >= 0 && j < W * H && steps[j] > d) {
          steps[j] = d;
          next.push(j);
        }
    front = next;
  }
  return steps;
}
function grass(w, h, seed, wrap = false) {
  const art = new Art(w, h);
  const field = (x, y, s, n) => {
    if (!wrap) return noise(x / s, y / s, n);
    // Blend across the seams so the forest texture repeats cleanly.
    const u = x / w,
      v = y / h;
    const at = (a, b) => noise((x - a * w) / s, (y - b * h) / s, n);
    return (
      at(0, 0) * (1 - u) * (1 - v) +
      at(1, 0) * u * (1 - v) +
      at(0, 1) * (1 - u) * v +
      at(1, 1) * u * v
    );
  };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const n = field(x, y * 1.25, 34, seed) * 0.68 + field(x, y * 1.2, 9, seed + 1) * 0.32;
      art.set(x, y, n > 0.6 ? GRASS.light : n < 0.4 ? GRASS.dark : GRASS.base);
    }
  return art;
}
const TUFTS = [
  ['s..s.', '.l.l.', '.dld.'],
  ['..s..', 'l.l.l', '.ddd.'],
  ['s.', 'ld'],
  ['.s', 'dl'],
  ['s..', '.l.', 'dd.'],
];
function tufts(art, seed, allowed, step = 12) {
  const random = rng(seed);
  for (let y = 4; y < art.height - 4; y += step)
    for (let x = 4; x < art.width - 6; x += step) {
      const xx = Math.floor(x + random() * step),
        yy = Math.floor(y + random() * step),
        kind = TUFTS[Math.floor(random() * TUFTS.length)];
      if (random() < 0.22 || !allowed(xx, yy)) continue;
      art.stamp(xx, yy, kind, { s: GRASS.sun, l: BLADE, d: GRASS.deep });
    }
}
function flower(art, x, y, kind) {
  const [petal, heart] = PETALS[kind];
  art.set(x, y + 2, GRASS.deep);
  art.set(x + 1, y + 2, GRASS.deep);
  for (const [dx, dy] of [
    [0, -1],
    [-1, 0],
    [1, 0],
    [0, 1],
  ])
    art.set(x + dx, y + dy, petal);
  art.set(x, y, heart);
}

function meadow() {
  const art = grass(W, H, 11);
  const path = mask('p', 31),
    water = pond(),
    road = inset(path),
    shore = inset(water);
  const land = inset(water.map((v) => 1 - v));
  const free = (x, y, room = 4) => {
    for (const [dx, dy] of [
      [0, 0],
      [room, 0],
      [-room, 0],
      [0, room],
      [0, -room],
    ]) {
      const xx = x + dx,
        yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) return false;
      const i = yy * W + xx;
      if (path[i] || water[i] || land[i] < 7) return false;
      const plot = geometry.obstacles[0];
      if (
        xx * 2 > plot.x - 14 &&
        xx * 2 < plot.x + plot.w + 14 &&
        yy * 2 > plot.y - 18 &&
        yy * 2 < plot.y + plot.h + 8
      )
        return false;
    }
    return true;
  };
  const random = rng(2027);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (path[i]) {
        const north = !path[Math.max(0, i - W)] || !path[Math.max(0, i - 2 * W)];
        const n = noise(x / 11, y / 7, 3) * 0.7 + noise(x / 3, y / 2, 5) * 0.3;
        art.set(
          x,
          y,
          north
            ? '#a8743f'
            : road[i] === 1
              ? '#c08a50'
              : road[i] === 2
                ? '#d6a567'
                : n > 0.62
                  ? '#ecc892'
                  : n < 0.36
                    ? '#e0b77c'
                    : '#e7c087'
        );
      } else if (!water[i] && road[i] === 0 && !water[i]) {
        // The lawn stands a little above the road: a lit lip where they meet.
        if (path[i + W] && y < H - 1) art.set(x, y, GRASS.sun);
        else if ((path[i - W] && y) || path[i - 1] || path[i + 1]) art.set(x, y, GRASS.dark);
      }
      if (!water[i] && land[i] <= 5) {
        const sand = land[i] + (noise(x / 4, y / 4, 8) - 0.5) * 2.4;
        art.set(
          x,
          y,
          sand > 4.6 ? GRASS.deep : sand > 3.6 ? '#c9a868' : sand > 1.6 ? '#ecd5a0' : '#d8b67c'
        );
      }
      if (water[i]) {
        let bank = 0;
        while (bank < 6 && water[i - (bank + 1) * W]) bank++;
        const d = shore[i] + (noise(x / 7, y / 5, 13) - 0.5) * 5;
        art.set(
          x,
          y,
          bank < 2
            ? '#7a5240'
            : bank < 3
              ? '#5a3c3a'
              : bank === 3 || shore[i] === 1
                ? '#d6f7f2'
                : d < 5
                  ? '#7fdbe0'
                  : d < 10
                    ? '#4dbfdb'
                    : d < 18
                      ? '#319fd6'
                      : '#2583c4'
        );
      }
    }
  // Pebbles, footprints of light and loose grass on the road.
  for (let n = 0; n < 1500; n++) {
    const x = Math.floor(random() * W),
      y = Math.floor(random() * H),
      i = y * W + x;
    if (!path[i] || road[i] < 4) continue;
    if (n % 6 === 0) {
      art.h(x, x + 2, y, '#fbe6bf');
      art.h(x, x + 2, y + 1, '#b98a58');
      art.set(x + 1, y, '#fff3d8');
    } else if (n % 6 < 3) art.h(x, x + 1 + (n % 3), y, '#d2a266');
    else if (n % 6 === 3) art.h(x, x + 2, y, '#f6dcae');
  }
  for (let i = 0; i < W * H; i++) {
    if (!path[i] || road[i] !== 1 || random() > 0.42) continue;
    const x = i % W,
      y = Math.floor(i / W),
      long = 1 + Math.floor(random() * 3);
    if (!path[i - W]) {
      for (let k = 0; k < long; k++) art.set(x, y + k, k === long - 1 ? GRASS.deep : GRASS.base);
    } else if (!path[i + W]) {
      for (let k = 0; k < long; k++) art.set(x, y - k, k ? GRASS.light : GRASS.base);
    } else art.set(x, y, GRASS.base);
  }
  // Water: ripples, glints and lily pads.
  for (let n = 0; n < 420; n++) {
    const x = Math.floor(random() * W),
      y = Math.floor(random() * H),
      i = y * W + x,
      long = 3 + Math.floor(random() * 6);
    if (shore[i] < 7 || shore[i + long] < 5) continue;
    art.h(x, x + long, y, shore[i] > 16 ? '#3f9fdb' : '#6fcfe6');
    if (n % 5 === 0) art.h(x + 1, x + 2, y, '#e8fbff');
  }
  for (const [x, y, bloom] of [
    [418, 270, 1],
    [428, 277, 0],
    [456, 303, 1],
    [446, 309, 0],
    [463, 266, 0],
  ]) {
    if (shore[y * W + x] < 5) continue;
    art.ellipse(x + 0.5, y + 1.5, 5, 2.6, '#1f6fae');
    art.ellipse(x, y, 4.6, 2.5, LEAF[2]);
    art.ellipse(x, y - 0.4, 3.8, 1.8, LEAF[4]);
    art.line(x, y, x + 4, y + 1, '#2583c4');
    art.set(x - 2, y - 1, LEAF[5]);
    if (bloom)
      art.stamp(x - 2, y - 4, ['..a..', 'babab', '.bcb.'], {
        a: '#fff4f1',
        b: '#ff9dbb',
        c: '#ffd34f',
      });
  }
  for (const [x, y] of [
    [401, 296],
    [406, 303],
    [469, 280],
    [472, 286],
    [424, 318],
    [452, 318],
  ]) {
    for (const [dx, tall] of [
      [0, 9],
      [2, 12],
      [4, 8],
      [5, 10],
    ]) {
      art.v(x + dx, y - tall, y, dx % 4 ? LEAF[3] : LEAF[4]);
      if (tall > 8) art.rect(x + dx, y - tall - 2, 1, 4, BARK[2]);
    }
  }
  for (const [x, y, r] of [
    [408, 259, 4],
    [415, 255, 3],
    [470, 262, 3],
    [472, 310, 4],
    [402, 311, 3],
    [441, 326, 4],
  ]) {
    art.ellipse(x, y + 1, r + 0.6, r * 0.75 + 0.6, STONE[0]);
    art.ellipse(x, y, r, r * 0.7, STONE[2]);
    art.ellipse(x - 0.6, y - 0.8, r * 0.7, r * 0.4, STONE[4]);
  }
  tufts(art, 611, (x, y) => free(x, y, 5));
  // Flowers grow in drifts, never one by one.
  for (const [cx, cy, count, kind] of [
    [60, 105, 9, 0],
    [96, 52, 8, 3],
    [150, 120, 9, 1],
    [190, 66, 7, 2],
    [226, 112, 6, 0],
    [330, 128, 8, 2],
    [392, 118, 8, 0],
    [428, 156, 7, 3],
    [452, 62, 7, 1],
    [310, 205, 9, 1],
    [380, 216, 8, 0],
    [352, 252, 8, 3],
    [250, 236, 7, 2],
    [118, 232, 9, 0],
    [62, 266, 7, 2],
    [152, 292, 8, 3],
    [240, 312, 8, 0],
    [300, 300, 9, 2],
    [120, 322, 7, 1],
    [386, 300, 6, 1],
    [262, 60, 6, 3],
    [34, 170, 6, 1],
    [470, 226, 6, 2],
  ])
    for (let n = 0; n < count; n++) {
      const angle = random() * 6.283,
        reach = Math.sqrt(random());
      const x = Math.round(cx + Math.cos(angle) * reach * 17),
        y = Math.round(cy + Math.sin(angle) * reach * 10);
      if (free(x, y, 4)) flower(art, x, y, random() < 0.8 ? kind : (kind + 1) % 4);
    }
  // Stepping stones from the cottage door down to the road.
  for (const [x, y] of [
    [343, 106],
    [346, 114],
    [342, 122],
    [345, 130],
    [342, 138],
    [344, 146],
  ]) {
    if (path[y * W + x]) continue;
    art.ellipse(x, y + 1, 5, 2.6, GRASS.deep);
    art.ellipse(x, y, 4.6, 2.3, STONE[3]);
    art.ellipse(x - 0.5, y - 0.5, 3.6, 1.5, STONE[4]);
    art.h(x - 3, x - 1, y - 1, STONE[5]);
  }
  // Kitchen garden on the sunny side of the cottage, fenced (solid in geometry.json).
  const plot = geometry.obstacles[0],
    [gx, gy, gw, gh] = [plot.x / 2, plot.y / 2, plot.w / 2, plot.h / 2];
  const pickets = (y) => {
    art.h(gx, gx + gw - 1, y - 3, BARK[1]);
    art.h(gx, gx + gw - 1, y - 4, BARK[4]);
    for (let x = gx; x < gx + gw; x += 4) {
      art.v(x, y - 6, y, '#fff6e2');
      art.v(x + 1, y - 5, y, '#d9c3a0');
      art.set(x, y + 1, GRASS.deep);
      art.set(x + 1, y + 1, GRASS.deep);
    }
  };
  art.rect(gx + 1, gy, gw - 2, gh - 1, '#7a4a37');
  for (let row = 0; row < 3; row++) {
    const y = gy + 3 + row * 7;
    art.h(gx + 2, gx + gw - 3, y + 3, '#a06a48');
    art.h(gx + 2, gx + gw - 3, y + 4, '#8d5a3f');
    art.h(gx + 2, gx + gw - 3, y + 6, '#55332f');
    for (let x = gx + 4; x < gx + gw - 6; x += 7) {
      if (row === 0)
        art.stamp(x, y, ['.aba.', 'abcba', 'bcdcb', '.bbb.'], {
          a: LEAF[6],
          b: LEAF[4],
          c: LEAF[5],
          d: '#eaf7b8',
        });
      if (row === 1)
        art.stamp(x, y - 1, ['a.b.a', '.aba.', '..a..', '.ooo.', '..p..'], {
          a: LEAF[4],
          b: LEAF[5],
          o: '#ff8b3d',
          p: '#c9582a',
        });
      if (row === 2)
        art.stamp(x, y, ['..b..', '.opo.', 'opopo', '.ppp.'], {
          b: LEAF[3],
          o: '#ffa94a',
          p: '#e2702c',
        });
    }
  }
  pickets(gy + 1);
  for (const x of [gx - 1, gx + gw - 1])
    for (let y = gy; y < gy + gh; y += 4) {
      art.v(x, y - 4, y, '#fff6e2');
      art.v(x + 1, y - 3, y + 1, '#c7ad88');
    }
  pickets(gy + gh - 2);
  return art;
}

/* ── Atlas, forest around the clearing and the still used on the home screen ── */
const { scenery, rocks } = geometry;
const INTERIOR = { 77: 'fruit', 78: 'blossom', 79: 'fruit', 80: 'pine', 82: 'blossom', 85: 'pine' };
function treeArt(frame) {
  const kind = INTERIOR[frame] ?? (frame < 76 && frame % 5 === 0 ? 'pine' : 'round');
  if (kind === 'pine') return pine(frame);
  if (kind === 'blossom') return roundTree(frame, BLOSSOM);
  if (kind === 'fruit') return roundTree(frame, LEAF_WARM, true);
  return roundTree(frame, frame % 4 === 1 ? LEAF_WARM : LEAF);
}
const frames = Array.from({ length: scenery.columns * scenery.rows }, (_, frame) =>
  frame === 87 ? cottage() : treeArt(frame)
);
const atlas = new Art((scenery.width / 2) * scenery.columns, (scenery.height / 2) * scenery.rows);
frames.forEach((art, frame) =>
  atlas.paste(
    art,
    (frame % scenery.columns) * art.width,
    Math.floor(frame / scenery.columns) * art.height
  )
);
const stones = [rock(0), rock(1)];
const stoneSheet = new Art(64, 16);
stones.forEach((art, frame) => stoneSheet.paste(art, frame * 32, 0));

const ground = meadow();
const still = new Art(W, H);
still.paste(ground, 0, 0);
[
  ...rocks.objects.map((o) => ({ art: stones[o.frame], x: o.x, y: o.y, foot: o.y + 32 })),
  ...scenery.objects.map((o) => ({ art: frames[o.frame], x: o.x, y: o.y, foot: o.y + 156 })),
]
  .sort((a, b) => a.foot - b.foot)
  .forEach(({ art, x, y }) => still.paste(art, Math.round(x / 2), Math.round(y / 2)));

function fringe() {
  const art = grass(256, 192, 71, true),
    random = rng(7319),
    trees = [];
  tufts(art, 90, () => true, 14);
  for (let row = 0; row < 5; row++)
    for (let column = 0; column < 7; column++) {
      const frame = Math.floor(random() * 76);
      const x = Math.floor(column * 36.6 + (row % 2) * 18 + random() * 9),
        y = Math.floor(row * 38.4 + 20 + random() * 8);
      for (const dy of [-192, 0, 192])
        for (const dx of [-256, 0, 256]) trees.push({ art: frames[frame], x: x + dx, y: y + dy });
    }
  trees.sort((a, b) => a.y - b.y).forEach((t) => art.paste(t.art, t.x - 39, t.y - 78));
  return art;
}

/* ── Grass where creatures hide: three 36×24 clumps, drawn behind and in front ── */
function habitat(front) {
  const sheet = new Art(108, 24);
  for (let frame = 0; frame < 3; frame++) {
    const random = rng(400 + frame),
      left = frame * 36;
    for (let n = 0; n < (front ? 15 : 24); n++) {
      const x = left + 5 + Math.floor((n / (front ? 15 : 24)) * 26 + random() * 2),
        tall = front ? 4 + random() * 4 : 10 + random() * 9 - Math.abs(x - left - 18) * 0.35,
        lean = (x - left - 18) * 0.13 + (random() - 0.5) * 2;
      const tone = 2 + Math.floor(random() * 3);
      for (let k = 0; k <= tall; k++) {
        const xx = Math.round(x + lean * (k / tall) ** 1.6),
          y = 23 - k;
        sheet.set(
          xx,
          y,
          k > tall - 2 ? LEAF[tone + 2] : k > tall * 0.45 ? LEAF[tone + 1] : LEAF[tone - 1]
        );
        if (k < tall * 0.7) sheet.set(xx + 1, y, LEAF[tone - 1]);
      }
    }
    if (!front)
      for (const [dx, y] of [
        [9, 9],
        [24, 7],
      ])
        flower(sheet, left + dx + frame, y + frame, frame);
  }
  return sheet;
}

/* ── Ways down: 32×24 frames, dark opening on x 7–24, y 8–15 ── */
function hole(hidden) {
  const sheet = new Art(192, 24);
  const glow = hidden ? ['#4b2c86', '#8c5be0', '#d2b4ff'] : ['#123e8c', '#0083fe', '#9fd3ff'];
  for (let frame = 0; frame < 6; frame++) {
    const art = new Art(32, 24);
    art.ellipse(16, 14, 15, 8, SHADOW);
    for (let y = 2; y < 23; y++)
      for (let x = 0; x < 32; x++) {
        const outer = ((x - 15.5) / 14.4) ** 2 + ((y - 12.4) / 7.9) ** 2,
          inner = ((x - 15.5) / 9.9) ** 2 + ((y - 11.6) / 4.7) ** 2;
        if (outer > 1) continue;
        if (inner <= 1) {
          const step = Math.floor((y - 7) / 2);
          const lit = y > 9 && Math.abs(x - 15.5) < 8 - (4 - step) * 1.3;
          art.set(x, y, lit ? (y % 2 ? glow[0] : '#0c1330') : '#070b1e');
          continue;
        }
        const angle = Math.atan2((y - 12.4) * 1.8, x - 15.5) + Math.PI,
          block = (angle / (Math.PI * 2)) * 14;
        const seam = block % 1 < 0.1,
          rim = outer > 0.86;
        let v = 3 - (x - 15) / 14 - (y - 12) / 9 + (Math.floor(block) % 3 === 0 ? 0.6 : 0);
        if (y > 17) v -= 1;
        if (rim) v = y > 12 ? 0 : Math.min(v, 2);
        art.set(x, y, STONE[seam ? 1 : Math.max(0, Math.min(5, Math.round(v)))]);
      }
    if (hidden)
      for (const [x, y] of [
        [3, 9],
        [6, 6],
        [25, 7],
        [28, 12],
        [5, 17],
        [22, 19],
      ]) {
        art.ellipse(x, y, 2.4, 1.6, LEAF[1]);
        art.set(x - 1, y - 1, LEAF[4]);
        art.set(x, y - 1, LEAF[5]);
        art.set(x + 1, y, LEAF[3]);
      }
    // Motes rise out of the dark, one step per frame.
    for (let n = 0; n < 4; n++) {
      const rise = (frame + n * 2) % 6;
      art.set(9 + n * 4 + (n % 2), 15 - rise, glow[rise > 3 ? 2 : 1]);
    }
    sheet.paste(art, frame * 32, 0);
  }
  return sheet;
}

/* ── Battlefield, 240×100. Platforms keep the spots the fighters stand on ── */
function battlefield() {
  const art = new Art(240, 100);
  const sky = ['#5fb8f2', '#7cc8f7', '#9cd8fa', '#bde7fb', '#dcf4fb'];
  for (let y = 0; y < 46; y++) art.h(0, 239, y, sky[Math.min(4, Math.floor(y / 7.5))]);
  for (const [cx, cy, size] of [
    [58, 11, 1],
    [128, 7, 0.75],
    [196, 14, 0.9],
  ]) {
    for (const [dx, dy, r] of [
      [-11, 2, 5],
      [-4, -1, 7],
      [5, 0, 6],
      [12, 2, 4],
    ])
      art.ellipse(cx + dx * size, cy + dy * size, r * size + 2, r * size, '#ffffff');
    art.h(cx - 16 * size, cx + 16 * size, cy + 5 * size, '#d7ecfa');
  }
  for (let x = 0; x < 240; x++) {
    const far = 22 + Math.round(noise(x / 26, 1, 5) * 12 + noise(x / 7, 1, 6) * 3),
      near = 30 + Math.round(noise(x / 17, 2, 7) * 8);
    art.v(x, far, 46, '#8fc0e6');
    if (noise(x / 5, 9, 8) > 0.45) art.v(x, far, far + 2, '#cfe6f7');
    art.v(x, near, 46, '#69a7c4');
  }
  for (const [y, count, scale, palette] of [
    [45, 15, 0.42, ['#2c6a72', '#357c78', '#43907c', '#56a481', '#6fb887', '#8acb8f', '#a6dc9b']],
    [50, 11, 0.62, LEAF],
  ])
    for (let n = 0; n <= count; n++) {
      const cx = (n / count) * 240 + ((n * 37) % 9) - 4,
        w = 20 * scale,
        blob = new Art(240, 100);
      canopy(
        blob,
        [
          [cx, y - 11 * scale, w * 1.1, 15 * scale],
          [cx - w * 0.5, y - 7 * scale, w * 0.7, 9 * scale, 3],
          [cx + w * 0.45, y - 14 * scale, w * 0.65, 10 * scale, 4],
        ],
        palette,
        n + count * 9
      );
      art.paste(blob, 0, 0);
    }
  const lawn = grass(240, 100, 23);
  for (let y = 46; y < 100; y++)
    for (let x = 0; x < 240; x++) {
      const edge = 47 + Math.round(noise(x / 4, 3, 9) * 2);
      if (y < edge) continue;
      const i = (y * 240 + x) * 4;
      art.data.set(lawn.data.subarray(i, i + 4), i);
      if (y === edge) art.set(x, y, GRASS.sun);
    }
  // The road runs between the two fighters.
  for (let y = 49; y < 100; y++) {
    const t = (y - 49) / 51,
      middle = 128 + Math.sin(t * 5) * 9 * (1 - t * 0.4) + t * 6,
      half = 6 + t * 30;
    for (let x = Math.round(middle - half); x <= middle + half; x++) {
      const rim = Math.min(x - middle + half, middle + half - x);
      art.set(
        x,
        y,
        rim < 1
          ? '#a8743f'
          : rim < 3
            ? '#d6a567'
            : noise(x / 9, y / 4, 3) > 0.6
              ? '#f0d09b'
              : '#e7c087'
      );
    }
  }
  const clear = (x, y) => y > 52 && Math.abs(x - 131) > 14 + (y - 49) * 0.62;
  tufts(art, 77, clear, 10);
  // Large trees frame both sides.
  for (const [frame, x, y] of [
    [21, -4, 58],
    [78, 238, 60],
  ])
    art.paste(frames[frame], x - 39, y - 78);
  for (const [cx, cy, rx, ry] of [
    [182, 36, 41, 7],
    [56, 82, 53, 11],
  ]) {
    art.ellipse(cx, cy + 5, rx, ry, '#12353a4d');
    art.ellipse(cx, cy + 3, rx, ry, '#5a3c3a');
    art.ellipse(cx, cy + 2, rx, ry, '#7a5240');
    art.ellipse(cx, cy, rx, ry, GRASS.deep);
    art.ellipse(cx, cy - 1, rx - 1, ry - 0.6, GRASS.light);
    art.ellipse(cx, cy - 0.5, rx - 6, ry - 2, '#79c45a');
    art.ellipse(cx - rx * 0.1, cy - 1, rx - 15, ry - 4, '#8bd065');
    const random = rng(cx);
    for (let n = 0; n < rx; n++) {
      const a = random() * 6.283,
        x = Math.round(cx + Math.cos(a) * (rx - 1)),
        y = Math.round(cy + Math.sin(a) * (ry - 0.5));
      art.v(x, y - 2, y, Math.sin(a) > 0 ? BLADE : GRASS.sun);
    }
  }
  for (const [x, y, kind] of [
    [12, 62, 2],
    [22, 58, 0],
    [31, 63, 2],
    [94, 60, 1],
    [206, 66, 0],
    [216, 72, 2],
    [228, 64, 0],
    [196, 82, 1],
    [224, 88, 3],
    [208, 92, 2],
  ])
    flower(art, x, y, kind);
  return art;
}

/* ── Arena under the clearing, 384×256. The floor matches the walkable oval ── */
function arena() {
  const art = new Art(384, 256);
  const cave = ['#080c22', '#0d1433', '#141d47', '#1c2960', '#28387a'];
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 384; x++) {
      const away = Math.hypot((x - 192) / 215, (y - 140) / 135),
        n = noise(x / 22, y / 15, 5) * 0.6 + noise(x / 6, y / 5, 6) * 0.4;
      art.set(x, y, cave[Math.max(0, Math.min(3, Math.round(3.3 - away * 2.8 + (n - 0.5) * 2)))]);
    }
  // Rock curtain along the top.
  const random = rng(88);
  for (const [reach, color, lit] of [
    [58, cave[3], cave[4]],
    [40, cave[2], cave[3]],
    [24, cave[1], cave[2]],
  ])
    for (let x = -10; x < 394; x += 13) {
      const w = 8 + random() * 8,
        tip = reach * (0.45 + random() * 0.6) * (0.55 + Math.abs(x - 192) / 260);
      art.polygon(
        [
          [x - w, -1],
          [x + w, -1],
          [x + 2, tip],
        ],
        color
      );
      art.line(x - w + 2, 0, x + 1, tip - 2, lit);
    }
  const rx = 146,
    ry = 77;
  art.ellipse(192, 158, rx + 6, ry + 6, '#050817');
  art.ellipse(192, 154, rx + 2, ry + 3, '#0f1739');
  art.ellipse(192, 151, rx + 1, ry + 1, STONE[0]);
  for (let y = 60; y < 240; y++)
    for (let x = 30; x < 354; x++) {
      const nx = (x - 192) / rx,
        ny = (y - 148) / ry,
        d = Math.sqrt(nx * nx + ny * ny);
      if (d > 1) continue;
      // Rings of paving stones around the emblem.
      const ring = Math.floor(d * 7),
        within = d * 7 - ring,
        count = 6 + ring * 7,
        slot = ((Math.atan2(ny, nx) + Math.PI) / 6.2832) * count + (ring % 2) * 0.5,
        tile = Math.floor(slot);
      const seam = within < 0.13 || slot % 1 < 0.1 * (count / 30) + 0.03;
      let v = 1.9 + (noise(tile * 7.1, ring * 3.3, 4) - 0.5) * 1.3 - ny * 0.35 - nx * 0.25;
      if (seam) v -= 1;
      else if (within > 0.86) v += 0.6;
      let color = ['#26305a', '#333f70', '#43508a', '#5764a3', '#7482bd'][
        Math.max(0, Math.min(4, Math.round(v)))
      ];
      if (d > 0.955) color = ny < 0 ? '#8b9ad0' : '#6d7bb4';
      else if (d > 0.925) color = '#0083fe';
      else if (d > 0.9) color = '#1c2960';
      art.set(x, y, color);
    }
  for (let a = 0; a < 360; a++) {
    const c = Math.cos((a * Math.PI) / 180),
      s = Math.sin((a * Math.PI) / 180);
    art.set(192 + c * 46, 148 + s * 24, '#6db1ff');
    art.set(192 + c * 44, 148 + s * 23, '#0062c4');
    if (a % 45 === 0) {
      art.ellipse(192 + c * 46, 148 + s * 24, 3, 2, '#c3e2ff');
      art.ellipse(192 + c * 46, 148 + s * 24, 1, 0.6, '#0083fe');
    }
  }
  const crystal = (x, y, size, purple) => {
    const c = purple
      ? ['#3b2470', '#6b46c8', '#9d7bf0', '#e0d0ff']
      : ['#0b3f8a', '#1f7fe0', '#5cb6ff', '#d6f0ff'];
    art.ellipse(x, y, size * 1.1, 2, '#05081799');
    for (const [dx, tall, w] of [
      [-size * 0.6, 0.65, 0.3],
      [size * 0.62, 0.55, 0.3],
      [0, 1, 0.42],
    ]) {
      const h = size * 2.3 * tall,
        half = size * w,
        cx = x + dx;
      const shape = (a, b) => [
        [cx + a, y],
        [cx + a, y - h * 0.7],
        [cx, y - h],
        [cx + b, y - h * 0.7],
        [cx + b, y],
      ];
      art.polygon(shape(-half - 1, half + 1), c[0]);
      art.polygon(shape(-half, half), c[1]);
      art.polygon(shape(-half, 0), c[2]);
      art.line(cx - half * 0.5, y - h * 0.25, cx - half * 0.4, y - h * 0.7, c[3]);
    }
  };
  for (const [x, y, size, purple] of [
    [24, 82, 9, 0],
    [44, 66, 6, 1],
    [120, 46, 6, 0],
    [262, 45, 7, 1],
    [340, 64, 8, 0],
    [362, 88, 6, 1],
    [20, 206, 9, 1],
    [48, 232, 7, 0],
    [338, 234, 9, 0],
    [366, 204, 7, 1],
  ])
    crystal(x, y, size, purple);
  for (const [x, y] of [
    [47, 119],
    [78, 82],
    [306, 82],
    [337, 119],
    [50, 190],
    [334, 190],
  ]) {
    art.ellipse(x + 2, y, 10, 3, '#05081799');
    art.rect(x - 6, y - 24, 13, 25, STONE[0]);
    art.rect(x - 5, y - 22, 11, 22, STONE[2]);
    art.rect(x - 5, y - 22, 3, 22, STONE[4]);
    art.rect(x + 3, y - 22, 3, 22, STONE[1]);
    art.h(x - 5, x + 5, y - 12, STONE[1]);
    for (const yy of [y - 27, y - 3]) {
      art.rect(x - 8, yy, 17, 5, STONE[0]);
      art.rect(x - 7, yy, 15, 3, STONE[3]);
      art.h(x - 7, x + 7, yy, STONE[5]);
    }
    crystal(x, y - 27, 4, 0);
  }
  const way = new Art(32, 24);
  way.paste(hole(false), 0, 0);
  art.paste(way, 176, 205);
  return art;
}

if (process.argv.includes('--pond')) {
  const water = pond(),
    strips = [];
  for (let y = 0; y < H; y += 6) {
    const xs = [];
    for (let i = y * W; i < Math.min(H, y + 6) * W; i++) if (water[i]) xs.push(i % W);
    if (xs.length) strips.push([y * 2, Math.min(...xs) * 2, Math.max(...xs) * 2 + 2, 12]);
  }
  console.log(JSON.stringify(strips));
  process.exit(0);
}
await Promise.all([
  ground.save(`${OUT}meadow.png`),
  atlas.save(`${OUT}grove.png`),
  stoneSheet.save(`${OUT}rocks.png`),
  still.save(`${OUT}clearing.png`),
  fringe().save(`${OUT}forest-fringe.png`),
  hole(false).save(`${OUT}stairs.png`),
  hole(true).save(`${OUT}rift.png`),
  battlefield().save(`${OUT}battle.png`),
  arena().save(`${OUT}arena.png`),
  habitat(false).save('public/assets/mundinho/habitats-back.png'),
  habitat(true).save('public/assets/mundinho/habitats-front.png'),
]);
console.log('Mundinho clearing drawn.');
