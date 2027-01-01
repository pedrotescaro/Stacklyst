import { Art } from './pixel-world.mjs';

/**
 * The nine enemies of the clearing, 48×48 cells with the soles on row 42. They
 * face left, where the player stands. One sheet row each:
 * 0–3 idle · 4–7 attack (wind up, leap, strike, land) · 8–10 hurt · 11 defeated.
 */
export const CELL = 48;
export const FRAMES = 12;
/** Bodies are drawn on a 32×32 grid; the margin around it leaves room for leaps and lunges. */
const LEFT = 8,
  TOP = 14,
  FLOOR = 28;

/** squash: + flatter, − taller · lean: top moves right (+) or left (−) · dx/dy: whole body. */
const POSES = [
  { squash: 0 },
  { squash: 0.5 },
  { squash: 1, beat: 1 },
  { squash: 0.5, beat: 1 },
  { squash: 2, lean: 2, dx: 2, face: 'angry', arm: -1 },
  { squash: -1.5, lean: -2, dx: -1, dy: -4, face: 'angry', arm: 0, beat: 1 },
  { squash: 0, lean: -4, dx: -3, dy: -1, face: 'bite', arm: 1 },
  { squash: 1.5, dx: -1, face: 'angry', arm: 0 },
  { squash: -0.5, lean: 4, dx: 2, dy: -1, face: 'hurt', arm: -1, beat: 1 },
  { squash: 2, lean: 2, dx: 3, face: 'hurt', arm: -1 },
  { squash: 0.5, lean: 1, dx: 1, face: 'hurt', arm: 0 },
  { squash: 3.5, dx: 1, face: 'out', arm: -1 },
].map((pose, index) => ({ lean: 0, dx: 0, dy: 0, arm: 0, beat: 0, face: 'calm', index, ...pose }));

class Sprite extends Art {
  constructor() {
    super(CELL, CELL);
  }
  set(x, y, hex) {
    super.set(Math.round(x) + LEFT, Math.round(y) + TOP, hex);
  }
  alpha(x, y) {
    return super.alpha(x + LEFT, y + TOP);
  }
  /** Draws a limb with its own outline, so it reads apart from what is behind it. */
  part(hex, draw) {
    const limb = new Sprite();
    draw(limb);
    limb.outline(hex);
    this.paste(limb, 0, 0);
  }
  /** A round volume lit from the upper left. Palette runs from deep shade to light. */
  ball(cx, cy, rx, ry, palette, { cut = Infinity, from = -Infinity } = {}) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
      if (y > cut || y < from) continue;
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const nx = (x - cx) / rx,
          ny = (y - cy) / ry;
        if (nx * nx + ny * ny >= 1) continue;
        const light = -nx * 0.55 - ny * 0.8;
        const rim = nx * nx + ny * ny;
        const tone = light < -0.62 ? 0 : light < -0.18 ? 1 : light < 0.46 || rim > 0.86 ? 2 : 3;
        this.set(x, y, palette[tone]);
      }
    }
  }
  /** Flat shape with a lit left edge and a shaded right one. */
  plate(points, palette) {
    const shape = new Sprite();
    shape.polygon(points, palette[2]);
    for (let y = -TOP; y < CELL - TOP; y++)
      for (let x = -LEFT; x < CELL - LEFT; x++) {
        if (!shape.alpha(x, y)) continue;
        const lit = !shape.alpha(x - 1, y) || !shape.alpha(x, y - 1);
        const dark = !shape.alpha(x + 1, y) || !shape.alpha(x, y + 1);
        this.set(x, y, palette[lit && !dark ? 3 : dark ? 1 : 2]);
      }
  }
  outline(hex) {
    const edge = [];
    for (let y = -TOP; y < CELL - TOP; y++)
      for (let x = -LEFT; x < CELL - LEFT; x++)
        if (
          !this.alpha(x, y) &&
          (this.alpha(x - 1, y) ||
            this.alpha(x + 1, y) ||
            this.alpha(x, y - 1) ||
            this.alpha(x, y + 1))
        )
          edge.push([x, y]);
    edge.forEach(([x, y]) => this.set(x, y, hex));
  }
  /** Rows slide sideways around the soles, then the whole body moves. */
  moved({ lean, dx, dy }) {
    const out = new Sprite();
    for (let y = 0; y < CELL; y++) {
      const row = Math.round((lean * (FLOOR + TOP - y)) / 20) + dx;
      for (let x = 0; x < CELL; x++) {
        const i = (y * CELL + x) * 4;
        if (this.data[i + 3] && x + row >= 0 && x + row < CELL && y + dy >= 0)
          out.data.set(this.data.subarray(i, i + 4), ((y + dy) * CELL + x + row) * 4);
      }
    }
    return out;
  }
}

/** Two eyes and a mouth. `ink` is the dark tone, `glint` the light in it. */
function face(
  art,
  x,
  y,
  mood,
  { gap = 7, ink = '#1b1833', glint = '#ffffff', mouth = '#7c1f3a', cheeks } = {}
) {
  const left = Math.round(x),
    right = left + gap;
  y = Math.round(y);
  const middle = left + Math.floor(gap / 2);
  if (mood === 'calm') {
    for (const eye of [left, right]) {
      art.rect(eye, y, 2, 4, ink);
      art.rect(eye, y, 1, 2, glint);
    }
    art.rect(middle, y + 3, 2, 1, ink);
    if (cheeks) {
      art.rect(left - 2, y + 4, 2, 1, cheeks);
      art.rect(right + 2, y + 4, 2, 1, cheeks);
    }
  } else if (mood === 'angry' || mood === 'bite') {
    art.rect(left, y + 1, 2, 3, ink);
    art.rect(right, y + 1, 2, 3, ink);
    art.set(left, y + 2, glint);
    art.set(right, y + 2, glint);
    art.line(left - 1, y - 1, left + 2, y + 1, ink);
    art.line(right + 2, y - 1, right - 1, y + 1, ink);
    if (mood === 'bite') {
      art.rect(middle - 1, y + 4, 4, 3, ink);
      art.rect(middle, y + 5, 2, 2, mouth);
      art.set(middle - 1, y + 4, '#ffffff');
      art.set(middle + 2, y + 4, '#ffffff');
    } else art.rect(middle - 1, y + 5, 4, 1, ink);
  } else {
    const rows = mood === 'out' ? ['k.k', '.k.', 'k.k'] : null;
    art.stamp(left - 1, y + 1, rows ?? ['k..', '.kk', 'k..'], { k: ink });
    art.stamp(right, y + 1, rows ?? ['..k', 'kk.', '..k'], { k: ink });
    art.rect(middle, y + 4, 2, mood === 'out' ? 1 : 2, ink);
  }
}

/* ── Slimes ── */
function slime(pose, { palette, line, shine, core, drop }) {
  const art = new Sprite();
  const rx = 9.4 + pose.squash * 0.7,
    top = FLOOR - (drop ? 15 : 14) + pose.squash * 1.5,
    height = FLOOR - top;
  const cx = 15.5;
  // A dome that swells just above the ground.
  const width = (y) => {
    const t = (FLOOR - y) / height;
    if (t < 0 || t > 1) return 0;
    const dome = t < 0.25 ? 0.93 + t * 0.28 : Math.sqrt(Math.max(0, 1 - ((t - 0.25) / 0.77) ** 2));
    return rx * dome;
  };
  for (let y = Math.floor(top); y < FLOOR; y++) {
    const half = width(y);
    for (let x = Math.ceil(cx - half); x <= cx + half; x++) {
      const nx = (x - cx) / Math.max(half, 1),
        t = (FLOOR - y) / height;
      const tone =
        nx > 0.72 || t < 0.12 ? 0 : nx > 0.4 || t < 0.26 ? 1 : nx < -0.2 && t > 0.55 ? 3 : 2;
      art.set(x, y, palette[tone]);
    }
  }
  if (drop) {
    // The tip of the drop curls towards where the slime came from.
    const tip = Math.ceil(top) + 1;
    art.stamp(12, tip - 6, ['.....bb', '...bbb.', '..abb..', '..abbc.', '.aabbbc', 'aaabbbcc'], {
      a: palette[3],
      b: palette[2],
      c: palette[1],
    });
  } else {
    // Blobs melting off the body.
    const low = FLOOR - 2;
    art.rect(5 - Math.round(pose.squash * 0.7), low, 3, 2, palette[2]);
    art.rect(24 + Math.round(pose.squash * 0.7), low, 3, 2, palette[0]);
  }
  art.outline(line);
  const y = Math.round(top + height * (drop ? 0.36 : 0.34));
  // Wet shine and a bubble rising inside.
  art.rect(cx - rx * 0.62, y - 3, 3, 1, shine);
  art.rect(cx - rx * 0.62 - 1, y - 2, 2, 2, shine);
  art.set(21 - pose.beat, y - 2 - pose.beat, shine);
  core(art, FLOOR);
  face(art, 10, y, pose.face, { cheeks: '#ff8fb0', ink: '#14223a' });
  return art;
}

/* ── Flames ── */
function flame(pose, { palette, line, heart, wild }) {
  const art = new Sprite();
  const flick = pose.beat ? 1 : 0;
  const top = 12 + pose.squash * 1.2;
  const rx = 9 + pose.squash * 0.5;
  const tongue = (x, y, height, w, sway) => {
    for (let i = 0; i <= height; i++) {
      const t = i / height,
        half = (w * (1 - t) ** 0.75) / 2;
      const mid = x + sway * t * t;
      for (let xx = Math.round(mid - half); xx <= mid + half; xx++)
        art.set(xx, y - i, palette[xx < mid - half * 0.3 ? 2 : 1]);
    }
  };
  const base = top + 6;
  tongue(9, base, 9 + flick * 2, 7, -2 - pose.lean * 0.3);
  tongue(22, base, 8 + (1 - flick) * 2, 7, 2 + flick);
  tongue(15.5, base - 2, (wild ? 13 : 11) + flick, 10, flick ? 2 : -1);
  if (wild) {
    // Two burning arms that rise when it strikes.
    const lift = pose.arm * 4;
    tongue(4, 22 - lift, 7 + flick, 5, -2);
    tongue(27, 22 - Math.max(0, lift), 7 + (1 - flick), 5, 2);
    art.ball(5, 22 - lift, 3, 3, palette);
    art.ball(26, 22 - Math.max(0, lift), 3, 3, palette);
  }
  art.ball(15.5, (top + FLOOR) / 2 + 1, rx, (FLOOR - top) / 2 + 1, palette, { cut: FLOOR - 1 });
  // Hot heart, brighter towards the middle.
  const y = Math.round((top + FLOOR) / 2);
  art.ellipse(15, y + 2.5, rx - 3, 5.4, heart[0]);
  art.ellipse(14.5, y + 3, rx - 4.6, 4, heart[1]);
  for (let i = 0; i < 6; i++)
    art.set(14 + (i % 2) + (flick ? 1 : 0), y - 3 - i, i < 3 ? heart[1] : heart[0]);
  art.outline(line);
  // Loose sparks.
  art.set(6 - flick, 9 + flick * 2, palette[3]);
  art.set(25 + flick, 7 - flick, palette[3]);
  if (pose.face === 'bite')
    art.stamp(1, y + 2, ['.hh', 'hHH', '.hh'], { h: palette[3], H: heart[1] });
  face(art, 10, y, pose.face, {
    ink: wild ? '#3b0d1c' : '#3d1420',
    cheeks: wild ? null : '#ff7a5c',
  });
  return art;
}

/* ── Beetles ── */
function beetle(pose, { shell, skin, line, eye, spot, horn }) {
  const art = new Sprite();
  const s = pose.squash;
  const top = 10 + s * 1.2;
  const step = pose.beat;
  // Legs under the shell.
  for (const [x, reach] of [
    [8, -2],
    [13, -1],
    [19, 1],
    [24, 2],
  ]) {
    const up = x > 15 === Boolean(step) ? 1 : 0;
    art.line(x, 23, x + reach, 26 - up, skin[1]);
    art.rect(x + reach - (reach < 0 ? 1 : 0), 27 - up, 2, 1, skin[0]);
  }
  // Folded wings open during the leap.
  if (pose.index === 5) {
    art.plate(
      [
        [19, top + 1],
        [30, top - 6],
        [31, top],
        [23, top + 7],
      ],
      ['#8fb9e8', '#a9d2f5', '#cfeaff', '#ffffff']
    );
    art.plate(
      [
        [17, top],
        [22, top - 8],
        [27, top - 7],
        [21, top + 5],
      ],
      ['#8fb9e8', '#a9d2f5', '#e2f4ff', '#ffffff']
    );
  }
  const cy = (top + 25) / 2;
  art.ball(18, cy, 9.6 + s * 0.4, (25 - top) / 2 + 0.6, shell);
  // Split between the wing cases, with a lit edge.
  for (let y = Math.round(top) + 1; y < 24; y++) {
    const x = Math.round(19 + ((y - top) / 14) * 2);
    art.set(x, y, shell[0]);
    art.set(x + 1, y, shell[2]);
  }
  spot(art, Math.round(cy));
  // Head, low and to the front.
  const hy = Math.round(cy + 3);
  art.part(line, (limb) => limb.ball(8.5, hy, 5.6, 5, skin));
  if (horn) {
    const lift = pose.arm > 0 ? 2 : 0;
    art.plate(
      [
        [6, hy - 4],
        [10, hy - 4],
        [8 - lift, hy - 9 + lift],
        [3 - lift, hy - 13 + lift * 2],
        [4 - lift, hy - 8 + lift],
      ],
      horn
    );
  } else {
    // Feelers.
    art.line(7, hy - 5, 4 - step, hy - 10, skin[0]);
    art.line(10, hy - 5, 11 + step, hy - 11, skin[0]);
    art.rect(3 - step, hy - 11, 2, 2, eye);
    art.rect(11 + step, hy - 12, 2, 2, eye);
  }
  art.outline(line);
  const mood = pose.face;
  if (mood === 'hurt' || mood === 'out') face(art, 6, hy - 3, mood, { gap: 4, ink: eye });
  else {
    art.rect(5, hy - 2, 2, mood === 'calm' ? 3 : 2, eye);
    art.rect(10, hy - 2, 2, mood === 'calm' ? 3 : 2, eye);
    art.set(5, hy - 2, '#ffffff');
    art.set(10, hy - 2, '#ffffff');
    if (mood !== 'calm') {
      art.line(4, hy - 4, 7, hy - 3, line);
      art.line(12, hy - 4, 9, hy - 3, line);
    }
    if (mood === 'bite') art.stamp(5, hy + 2, ['wkkkw', '.w.w.'], { w: '#ffffff', k: line });
    else art.rect(7, hy + 2, 2, 1, line);
  }
  return art;
}

/* ── Sprout ── */
function sprout(pose) {
  const art = new Sprite();
  const LINE = '#143a2c',
    LEAF = ['#1f7a3f', '#34a34a', '#63cc55', '#a9ec74'],
    BULB = ['#a8733c', '#d19a55', '#f0c77c', '#ffe9b3'];
  const s = pose.squash,
    sway = pose.beat ? 1 : 0;
  const top = 14 + s * 1.2;
  // Feet.
  art.rect(10, 26, 4, 2, BULB[0]);
  art.rect(18, 26, 4, 2, BULB[0]);
  // Leaf arms: down at rest, forward as blades when it strikes.
  const arm = pose.arm;
  if (arm > 0)
    art.plate(
      [
        [9, 20],
        [6, 15],
        [0, 14],
        [2, 19],
        [7, 23],
      ],
      LEAF
    );
  else
    art.plate(
      [
        [8, 19],
        [4, 19 + arm * 3],
        [2, 23 + arm * 5],
        [6, 24 + arm * 3],
        [9, 23],
      ],
      LEAF
    );
  art.plate(
    [
      [23, 19],
      [28, 19 - sway + arm],
      [30, 23 - sway],
      [26, 24],
      [22, 23],
    ],
    LEAF
  );
  art.ball(15.5, (top + 27) / 2, 8.6 + s * 0.5, (27 - top) / 2 + 0.6, BULB);
  // Stem and the two leaves on top: one says yes, the other says no.
  const root = Math.round(top);
  art.rect(15, root - 5, 2, 6, LEAF[1]);
  art.plate(
    [
      [15, root - 3],
      [11, root - 8 - sway],
      [5, root - 9 - sway],
      [3, root - 5 - sway],
      [9, root - 3],
    ],
    LEAF
  );
  art.plate(
    [
      [17, root - 4],
      [20, root - 10 + sway],
      [26, root - 12 + sway],
      [28, root - 8 + sway],
      [23, root - 4],
    ],
    LEAF
  );
  // Leafy collar.
  for (let i = 0; i < 5; i++)
    art.stamp(8 + i * 3, root + 1 - (i % 4 ? 1 : 0), ['aab', '.b.'], { a: LEAF[2], b: LEAF[1] });
  art.outline(LINE);
  art.line(6, root - 7 - sway, 13, root - 4, LEAF[0]);
  art.line(25, root - 10 + sway, 19, root - 5, LEAF[0]);
  face(art, 11, root + 4, pose.face, { gap: 6, ink: '#3c2414', cheeks: '#ff9d7a' });
  return art;
}

/* ── Null ghost and titan ── */
function ghost(pose) {
  const art = new Sprite();
  const LINE = '#1d1740',
    CLOAK = ['#3e3485', '#5b4db3', '#8474dc', '#b9adff'];
  const s = pose.squash,
    drift = pose.beat ? 1 : 0;
  const top = 5 + s * 1.3 + drift;
  // Hood and body, with a ragged hem that waves.
  for (let y = Math.round(top); y < 28; y++) {
    const t = (y - top) / (27 - top);
    const half =
      t < 0.42
        ? 8.6 * Math.sqrt(1 - ((0.42 - t) / 0.42) ** 2) + 0.6
        : 8.6 + (t - 0.42) * 3.4 + s * 0.3;
    for (let x = Math.ceil(15.5 - half); x <= 15.5 + half; x++) {
      const hem = 27 - Math.round((Math.sin((x + drift * 3) * 1.15) + 1) * 2.1);
      if (y > hem) continue;
      const nx = (x - 15.5) / half;
      const fold = Math.sin(x * 1.15 + drift) > 0.55 && t > 0.6;
      art.set(
        x,
        y,
        CLOAK[nx > 0.62 || t > 0.93 ? 0 : fold || nx > 0.28 ? 1 : nx < -0.35 && t < 0.6 ? 3 : 2]
      );
    }
  }
  // Hands: at its side, back, or clawing forward.
  const hy = 19 - pose.arm * 2;
  const hx = pose.arm > 0 ? 3 : 6;
  art.part(LINE, (limb) => limb.ball(hx, hy, 3, 2.6, CLOAK));
  art.part(LINE, (limb) => limb.ball(26, 20 + drift, 2.8, 2.6, CLOAK));
  if (pose.arm > 0) for (const y of [hy - 2, hy, hy + 2]) art.rect(hx - 4, y, 2, 1, '#d9fbff');
  // Empty hood.
  const y = Math.round(top + 5);
  art.ellipse(14.5, y + 3.5, 6.6, 5.4, '#17122f');
  art.outline(LINE);
  const glow = '#6cf3ff';
  if (pose.face === 'hurt' || pose.face === 'out')
    face(art, 11, y + 1, pose.face, { gap: 6, ink: glow });
  else {
    const h = pose.face === 'calm' ? 4 : 3;
    for (const x of [10, 16]) {
      art.rect(x, y + 5 - h, 3, h, glow);
      art.rect(x, y + 5 - h, 1, 2, '#ffffff');
    }
    if (pose.face !== 'calm') {
      art.line(9, y + 1, 12, y + 2, '#17122f');
      art.line(19, y + 1, 16, y + 2, '#17122f');
    }
    if (pose.face === 'bite') art.stamp(11, y + 6, ['g.g.g.g', '.g.g.g.'], { g: glow });
  }
  return art;
}
function titan(pose) {
  const art = new Sprite();
  const LINE = '#120b26',
    BODY = ['#2f2063', '#4a3390', '#6b4abb', '#9f80ea'],
    PLATE = ['#5d6180', '#878cad', '#bcc2de', '#f3f5ff'],
    GLOW = '#ff5ad0';
  const s = pose.squash,
    breathe = pose.beat ? 1 : 0;
  const top = 3 + s * 1.3 + breathe * 0.4;
  const ball = (...args) => art.part(LINE, (limb) => limb.ball(...args));
  ball(10, 24, 4.6, 5, BODY, { cut: 27 });
  ball(21, 24, 4.6, 5, BODY, { cut: 27 });
  const chest = top + 14;
  ball(15.5, chest, 9.4, 8.4 - s * 0.4, BODY);
  // The void where its heart should be.
  const core = Math.round(chest + 2);
  art.ellipse(15.5, core, 4.4, 4, LINE);
  art.ellipse(15.5, core, 2.8 + breathe * 0.6, 2.6 + breathe * 0.4, GLOW);
  art.rect(14, core - 1, 2, 1, '#ffffff');
  // Far arm, head, near arm: raised to wind up, slammed forward to strike.
  const y = Math.round(top + 9);
  ball(28, y + 11 - breathe, 4, 4.2, BODY);
  ball(26.5, y + 2, 4.8, 4.4, PLATE);
  const h = Math.round(top);
  ball(15.5, h + 5, 6.4, 5.8, BODY);
  art.part(LINE, (limb) => {
    limb.plate(
      [
        [9, h + 2],
        [8, h - 4],
        [12, h - 1],
        [15, h - 6],
        [16, h - 6],
        [19, h - 1],
        [23, h - 4],
        [22, h + 2],
      ],
      PLATE
    );
    limb.h(9, 22, h + 1, PLATE[1]);
    limb.rect(15, h - 2, 2, 2, GLOW);
  });
  const raised = pose.index === 4;
  const fist = raised ? y - 7 : pose.arm > 0 ? y + 9 : y + 11 + (pose.arm < 0 ? 1 : 0);
  ball(raised ? 5 : pose.arm > 0 ? 1.5 : 3, fist, 4.4, 4.4, BODY);
  ball(4.8, y + 2, 4.8, 4.4, PLATE);
  if (pose.arm > 0)
    for (const [x, dy] of [
      [-4, 1],
      [-3, 5],
      [-4, -3],
    ])
      art.rect(x, fist + dy, 2, 1, '#ffd3f4');
  art.outline(LINE);
  if (pose.face === 'hurt' || pose.face === 'out')
    face(art, 12, h + 3, pose.face, { gap: 6, ink: '#ffd3f4' });
  else {
    const open = pose.face === 'calm' ? 2 : 3;
    for (const [x, inner] of [
      [11, 13],
      [17, 17],
    ]) {
      art.rect(x, h + 5, 3, open, GLOW);
      art.rect(x, h + 5, 1, 1, '#ffffff');
      art.set(inner, h + 5, LINE);
    }
    if (pose.face === 'bite') art.stamp(12, h + 9, ['wkwkwkw'], { w: '#ffffff', k: LINE });
  }
  return art;
}

const FIRE = ['#c22f1d', '#f0642a', '#ff9a3c', '#ffd34f'];
const WILD = ['#8c1235', '#d3203f', '#ff5a36', '#ffb02e'];
const PLUM = ['#3f2676', '#6338ab', '#9560dc', '#cfa4ff'];
const STEEL = ['#3c4a63', '#61738f', '#98abc6', '#e3edfa'];

/** Sheet order. */
export const CREATURE_ART = {
  'syntax-slime': (pose) =>
    slime(pose, {
      palette: ['#1f8a4c', '#38b653', '#6bdc5c', '#b4f57a'],
      line: '#0e3d33',
      shine: '#f3ffd6',
      // The semicolon everybody forgets, stuck inside the goo.
      core: (art, floor) => {
        art.rect(20, floor - 7, 2, 2, '#1f8a4c');
        art.rect(20, floor - 4, 2, 2, '#1f8a4c');
        art.set(20, floor - 2, '#1f8a4c');
      },
    }),
  'blue-slime': (pose) =>
    slime(pose, {
      palette: ['#1c62d1', '#2f8df2', '#5fbcff', '#b2e5ff'],
      line: '#10245c',
      shine: '#f4fcff',
      core: () => {},
      drop: true,
    }),
  ember: (pose) => flame(pose, { palette: FIRE, line: '#5b1420', heart: ['#ffd34f', '#fff3b0'] }),
  'byte-bug': (pose) =>
    beetle(pose, {
      shell: PLUM,
      skin: ['#2c1c52', '#46307a', '#6a4ca8', '#9b7ddb'],
      line: '#1c1136',
      eye: '#5cf0e4',
      // Bits on the shell: ones and zeros.
      spot: (art, y) => {
        art.rect(14, y - 4, 2, 2, '#5cf0e4');
        art.rect(24, y - 1, 2, 2, '#5cf0e4');
        art.rect(16, y + 2, 1, 3, '#5cf0e4');
      },
    }),
  forest: sprout,
  'null-ghost': ghost,
  'iron-beetle': (pose) =>
    beetle(pose, {
      shell: STEEL,
      skin: ['#262f45', '#3b4966', '#5c6d8e', '#8fa3c4'],
      line: '#141a2b',
      eye: '#ffb02e',
      horn: ['#9c6a16', '#d99a26', '#ffc94d', '#fff0b3'],
      // Riveted plates with a gold band.
      spot: (art, y) => {
        for (const [x, dy] of [
          [13, -4],
          [17, -6],
          [25, -3],
          [15, 4],
          [25, 3],
        ]) {
          art.set(x, y + dy, '#1f2a40');
          art.set(x - 1, y + dy - 1, '#ffffff');
        }
        for (let x = 11; x < 28; x++)
          if (art.alpha(x, y)) art.rect(x, y, 1, 2, x < 17 ? '#ffc94d' : '#d99a26');
      },
    }),
  'wild-ember': (pose) =>
    flame(pose, { palette: WILD, line: '#3b0a1f', heart: ['#ffb02e', '#ffe98a'], wild: true }),
  'null-titan': titan,
};

export function creatureFrames(id) {
  return POSES.map((pose) => CREATURE_ART[id](pose).moved(pose));
}

/* ── Chest and signpost, 24×24 cells drawn on the map's own grain ── */
const WOOD = ['#5b2f22', '#8a4b2c', '#b86f3a', '#de9a53'],
  GOLD = ['#a8661a', '#e09a26', '#ffc94d', '#fff0b3'],
  DARK = '#2b1420';

/** 0 closed · 1 the lock gives · 2–4 the lid rises · 5–6 coins jump out · 7 open. */
export function chestFrame(index) {
  const art = new Art(24, 24);
  const open = [0, 0, 1, 2, 3, 3, 3, 3][index];
  const shift = index === 1 ? 1 : 0;
  const left = 2,
    width = 20,
    rim = 13;
  for (let x = 3; x < 22; x++) art.set(x, 23, '#1f3d1c88');
  // Lid: a barrel top seen from the front, then its dark inside once it tips back.
  const lid = [7, 6, 6, 6][open],
    y = rim - lid - [0, 1, 3, 4][open] - shift;
  if (open < 2) {
    art.rect(left + 1, y, width - 2, 1, DARK);
    art.rect(left, y + 1, width, lid - 1, DARK);
    art.rect(left + 2, y + 1, width - 4, 1, WOOD[3]);
    art.rect(left + 1, y + 2, width - 2, 2, WOOD[2]);
    art.rect(left + 1, y + 4, width - 2, lid - 4, WOOD[1]);
    for (const x of [left + 3, left + width - 6]) {
      art.rect(x, y + 1, 3, lid - 1, GOLD[1]);
      art.rect(x, y + 1, 3, 1, GOLD[3]);
      art.v(x, y + 1, y + lid - 1, GOLD[2]);
    }
  } else {
    art.rect(left + 1, y, width - 2, 1, DARK);
    art.rect(left, y + 1, width, lid + 4, DARK);
    art.rect(left + 1, y + 1, width - 2, 2, WOOD[2]);
    art.rect(left + 1, y + 1, width - 2, 1, WOOD[3]);
    art.rect(left + 2, y + 3, width - 4, lid, '#4a2029');
    for (const x of [left + 3, left + width - 6]) {
      art.rect(x, y + 1, 3, 2, GOLD[2]);
      art.rect(x, y + 3, 3, lid, '#7a3d22');
    }
  }
  // What shows between the lid and the box while they part.
  if (open < 2 && rim > y + lid)
    art.rect(left + 1, y + lid, width - 2, rim - y - lid, open ? GOLD[3] : DARK);
  if (open > 0) {
    // Light and gold inside.
    art.rect(left + 2, rim - 1, width - 4, 1, GOLD[3]);
    if (open > 1) {
      art.rect(left + 2, rim - 2, width - 4, 2, GOLD[1]);
      for (let x = left + 3; x < left + width - 3; x += 3) {
        art.rect(x, rim - 3, 2, 2, GOLD[2]);
        art.set(x, rim - 3, GOLD[3]);
      }
    }
  }
  // Box.
  art.rect(left, rim, width, 10, DARK);
  art.rect(left + 1, rim + 1, width - 2, 8, WOOD[2]);
  art.rect(left + 1, rim + 1, width - 2, 1, WOOD[3]);
  art.rect(left + 1, rim + 4, width - 2, 1, WOOD[0]);
  art.rect(left + 1, rim + 5, width - 2, 4, WOOD[1]);
  for (const x of [left + 3, left + width - 6]) {
    art.rect(x, rim + 1, 3, 8, GOLD[1]);
    art.v(x, rim + 1, rim + 8, GOLD[2]);
    art.set(x + 1, rim + 2, GOLD[3]);
    art.set(x + 1, rim + 7, GOLD[0]);
  }
  // Lock with the Stacklyst blue gem.
  if (open === 0) {
    art.rect(9, rim - 2 + shift, 6, 6, DARK);
    art.rect(10, rim - 1 + shift, 4, 4, GOLD[2]);
    art.h(10, 13, rim - 1 + shift, GOLD[3]);
    art.rect(11, rim + shift, 2, 2, '#0083fe');
    art.set(11, rim + shift, '#b2e5ff');
  } else {
    art.rect(10, rim + 1, 4, 4, DARK);
    art.rect(11, rim + 1, 2, 3, GOLD[2]);
  }
  // Coins and sparkles.
  const coins =
    {
      4: [[11, 7]],
      5: [
        [5, 5],
        [11, 1],
        [17, 4],
      ],
      6: [
        [3, 9],
        [11, 3],
        [19, 8],
      ],
    }[index] ?? [];
  for (const [x, cy] of coins)
    art.stamp(x, cy, ['.oo.', 'ohgo', 'oggo', '.oo.'], { o: GOLD[0], g: GOLD[2], h: GOLD[3] });
  if (index === 5 || index === 6)
    for (const [x, cy] of [
      [2, 2],
      [21, 1],
      [8, 0],
    ])
      art.set(x, cy + index - 5, '#ffffff');
  return art;
}

export function signFrame() {
  const art = new Art(24, 24);
  for (let x = 6; x < 18; x++) art.set(x, 22, '#1f3d1c88');
  // Post.
  art.rect(10, 12, 5, 11, DARK);
  art.rect(11, 12, 3, 10, WOOD[1]);
  art.v(11, 12, 21, WOOD[2]);
  // Board: two planks with a worn corner.
  art.rect(1, 2, 22, 12, DARK);
  art.rect(2, 3, 20, 10, WOOD[2]);
  art.h(2, 21, 3, WOOD[3]);
  art.h(2, 21, 7, WOOD[1]);
  art.h(2, 21, 8, WOOD[3]);
  art.h(2, 21, 12, WOOD[1]);
  art.v(21, 4, 12, WOOD[1]);
  for (const [x, y] of [
    [1, 2],
    [22, 2],
    [1, 13],
    [22, 13],
  ])
    art.data.fill(0, (y * 24 + x) * 4, (y * 24 + x) * 4 + 4);
  for (const [x, y] of [
    [3, 4],
    [20, 4],
    [3, 11],
    [20, 11],
  ])
    art.set(x, y, GOLD[2]);
  // </> painted on it.
  art.stamp(
    5,
    5,
    ['...w....w..w..', '..w.....w...w.', '.w.....w.....w', '..w....w....w.', '...w..w....w..'],
    { w: '#fff6e2' }
  );
  // Cap, ivy and grass.
  art.h(8, 16, 1, DARK);
  art.h(9, 15, 1, WOOD[3]);
  art.stamp(0, 11, ['.l..', 'lLl.', '.llL', '..l.'], { l: '#34a34a', L: '#a9ec74' });
  art.stamp(7, 19, ['l......l', '.l.l..L.', '.Ll..lL.', 'LlL..LlL'], {
    l: '#34a34a',
    L: '#8fdc5e',
  });
  return art;
}
