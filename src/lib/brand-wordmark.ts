import { brandGeometry } from './brand-geometry';
import { brandWordmarkPaths } from './brand-wordmark-paths';

/** Raster copy of public/brand/wordmark.svg for the certificate renderer. */
export const brandWordmark = {
  file: 'public/brand/stacklyst-logo.webp',
  width: brandWordmarkPaths.width,
  height: brandWordmarkPaths.height,
  markHeight: brandGeometry.height,
} as const;
