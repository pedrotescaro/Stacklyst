import { credentialLanguageLogo } from './language-logos';

/*
 * One thick, flat piece per achievement: the outline says what kind it is and
 * the colour says which language. No lettering, so it still reads at 48 px;
 * the title and the state are always written next to it.
 */

const CENTER = { x: 120, y: 114 };
/** How far the piece stands out from the page, like the blocks of a trail. */
const DEPTH = 16;

type Point = readonly [number, number];
const n = (value: number) => String(Number(value.toFixed(2)));
const polar = (radius: number, degrees: number): Point => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return [CENTER.x + radius * Math.cos(angle), CENTER.y + radius * Math.sin(angle)];
};

/** Closed polygon whose corners are cut `radius` before each vertex and curved. */
function rounded(points: readonly Point[], radius: number) {
  return `${points
    .map((point, index) => {
      const toward = (other: Point) => {
        const length = Math.hypot(other[0] - point[0], other[1] - point[1]);
        const t = Math.min(0.5, radius / length);
        return `${n(point[0] + (other[0] - point[0]) * t)} ${n(point[1] + (other[1] - point[1]) * t)}`;
      };
      const before = toward(points[(index + points.length - 1) % points.length]);
      const after = toward(points[(index + 1) % points.length]);
      return `${index ? 'L' : 'M'}${before} Q${n(point[0])} ${n(point[1])} ${after}`;
    })
    .join(' ')} Z`;
}

const ring = (count: number, radius: number, turn = 0) =>
  Array.from({ length: count }, (_, i) => polar(radius, turn + (360 / count) * i));

/** Wavy seal: the control points outside and inside the edge alternate. */
function seal(lobes: number, outer: number, inner: number) {
  const step = 180 / lobes;
  const at = (point: Point) => `${n(point[0])} ${n(point[1])}`;
  const middle = (index: number): Point => {
    const a = polar(index % 2 ? inner : outer, step * index);
    const b = polar(index % 2 ? outer : inner, step * (index + 1));
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  let path = `M${at(middle(0))}`;
  for (let i = 1; i <= lobes * 2; i++) {
    path += ` Q${at(polar(i % 2 ? inner : outer, step * i))} ${at(middle(i))}`;
  }
  return `${path} Z`;
}

const star = Array.from({ length: 10 }, (_, i) => polar(i % 2 ? 84 : 118, 36 * i));

export const credentialBadgeShapes = {
  first_lesson: rounded(ring(24, 101), 40),
  section: rounded(ring(6, 114), 34),
  course: seal(12, 112, 92),
  practice: rounded(
    [
      [26, 20],
      [214, 20],
      [214, 208],
      [26, 208],
    ],
    58
  ),
  path: rounded(star, 30),
} as const;

export type CredentialBadgeKind = keyof typeof credentialBadgeShapes;
const shapeFor = (kind: string) =>
  credentialBadgeShapes[
    Object.hasOwn(credentialBadgeShapes, kind) ? (kind as CredentialBadgeKind) : 'practice'
  ];

/** JS and TS sit on their own colour, so the square of the logo becomes the piece. */
const palettes = {
  JS: { rim: '#e3ae12', side: '#a87400', face: '#F0DB4F' },
  TS: { rim: '#0062a6', side: '#003f6e', face: '#007acc' },
  PYTHON: { rim: '#3673a8', side: '#1f4a70', face: '#ffffff' },
  RUST: { rim: '#c2502a', side: '#85310f', face: '#ff9b73' },
  GO: { rim: '#00a3cc', side: '#006a86', face: '#ffffff' },
  JAVA: { rim: '#ea2d2e', side: '#9d1517', face: '#ffffff' },
};
const LOCKED = { rim: '#8b98a8', side: '#5c6877', face: '#d5dce5' };

export function credentialBadgePalette(language: string | null) {
  return (
    palettes[credentialLanguageLogo(language).language as keyof typeof palettes] ?? {
      rim: '#0083fe',
      side: '#0055a8',
      face: '#ffffff',
    }
  );
}

export function credentialBadgeLabel(kind: string) {
  const labels: Record<string, string> = {
    first_lesson: 'Primeiro passo',
    section: 'Seção concluída',
    course: 'Curso concluído',
    practice: 'Prática concluída',
    path: 'Trilha concluída',
  };
  return Object.hasOwn(labels, kind) ? labels[kind] : 'Conquista';
}

export interface CredentialBadgeSvgOptions {
  language: string | null;
  kind: string;
  locked?: boolean;
  title?: string;
  /** Supply a distinct prefix when multiple SVG badges share a document. */
  idPrefix?: string;
}

export function credentialBadgeIdPrefix(idPrefix = 'standalone') {
  return `credential-badge-${
    Array.from(idPrefix)
      .map((character) => character.codePointAt(0)!.toString(16))
      .join('-') || 'standalone'
  }`;
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    };
    return entities[character];
  });
}

export function credentialBadgeTitle({ language, kind, locked, title }: CredentialBadgeSvgOptions) {
  return `${title ?? `${credentialBadgeLabel(kind)} · ${credentialLanguageLogo(language).language}`}${locked ? ', a conquistar' : ''}`;
}

/** Only local, reviewed vector data enters this markup; all caller text is escaped separately. */
export function renderCredentialBadgeContents({
  language,
  kind,
  locked = false,
  idPrefix,
}: CredentialBadgeSvgOptions): string {
  const prefix = credentialBadgeIdPrefix(idPrefix);
  const palette = locked ? LOCKED : credentialBadgePalette(language);
  const logo = credentialLanguageLogo(language);
  const shape = shapeFor(kind);
  const scaled = (scale: number) =>
    `translate(${CENTER.x} ${CENTER.y}) scale(${scale}) translate(${-CENTER.x} ${-CENTER.y})`;
  const [x, y, width, height] = logo.placement;
  const logoContents = logo.contents
    .replace(/\bid="([^"]+)"/g, (_match, id: string) => `id="${prefix}-logo-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_match, id: string) => `url(#${prefix}-logo-${id})`);
  // The visible side is the outline swept downwards.
  const side = [1, 0.8, 0.6, 0.4, 0.2]
    .map((part) => `<path d="${shape}" transform="translate(0 ${DEPTH * part})"/>`)
    .join('');
  const tails =
    kind === 'course'
      ? `<path d="M66 176 L46 250 L74 240 L92 260 L112 190 Z M174 176 L194 250 L166 240 L148 260 L128 190 Z" fill="${palette.side}"/>`
      : '';
  const mutedFilter = locked
    ? `<filter id="${prefix}-muted" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/></filter>`
    : '';
  const lock = locked
    ? `<circle cx="188" cy="190" r="30" fill="#233346"/><g fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="175" y="187" width="26" height="19" rx="4" fill="#ffffff"/><path d="M180 186 V180 A8 8 0 0 1 196 180 V186"/></g>`
    : '';

  return `<defs><clipPath id="${prefix}-face"><path d="${shape}" transform="${scaled(0.86)}"/></clipPath>${mutedFilter}</defs>
<g data-credential-status="${locked ? 'locked' : 'earned'}" data-credential-kind="${escapeXml(credentialBadgeLabel(kind))}">
${tails}<g fill="${palette.side}">${side}</g>
<path d="${shape}" fill="${palette.rim}"/>
<path d="${shape}" transform="${scaled(0.86)}" fill="${palette.face}"/>
<g${locked ? ` filter="url(#${prefix}-muted)" opacity=".45"` : ''}><svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${logo.viewBox}" data-credential-logo="${logo.language}" aria-hidden="true" fill="#111111">${logoContents}</svg></g>
<path data-credential-shine="" d="M-14 130 L130 -14 L166 -14 L-14 166 Z M-14 184 L184 -14 L194 -14 L-14 194 Z" fill="#ffffff" opacity=".22" clip-path="url(#${prefix}-face)"/>${lock}
</g>`;
}

/** Pure standalone badge renderer shared by the browser and offline certificate/PDF output. */
export function renderCredentialBadgeSvg(options: CredentialBadgeSvgOptions): string {
  const titleId = `${credentialBadgeIdPrefix(options.idPrefix)}-title`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260" width="240" height="260" role="img" aria-labelledby="${titleId}"><title id="${titleId}">${escapeXml(credentialBadgeTitle(options))}</title>${renderCredentialBadgeContents(options)}</svg>`;
}
