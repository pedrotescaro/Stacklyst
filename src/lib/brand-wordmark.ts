import { brandWordmarkPaths } from './brand-wordmark-paths';

/**
 * The full Stacklyst logo: the winking robot plus the name, drawn as vectors by
 * `scripts/build-brand-logo.mjs`. `path` is the name alone, placed next to the
 * mark; `file` is the whole logo rasterised for the certificate PDF.
 */
export const brandWordmark = {
  viewBox: brandWordmarkPaths.viewBox,
  path: brandWordmarkPaths.letters.map((letter) => letter.d).join(''),
  /** Path on disk, for server-side use (PDF certificates). */
  file: 'public/brand/stacklyst-logo.webp',
  width: brandWordmarkPaths.width,
  height: brandWordmarkPaths.height,
  /** Height of the robot's tile; sizes elsewhere are given as this height. */
  markHeight: brandWordmarkPaths.height,
} as const;

/** Wordmark height and width relative to the mark height. */
export const WORDMARK_HEIGHT_RATIO = brandWordmark.height / brandWordmark.markHeight;
export const WORDMARK_WIDTH_RATIO = brandWordmark.width / brandWordmark.markHeight;
