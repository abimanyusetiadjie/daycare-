import { getImage } from 'astro:assets';
import { daycareImages } from '../data/daycare';
import type { DaycareImageKey } from '../data/types';

export interface OptimizedImageAsset {
  src: string;
  width: number;
  height: number;
}

const WIDE_KEYS = new Set<DaycareImageKey>([
  'hero-slide-1',
  'hero-slide-2',
  'hero-real-1-desktop',
  'hero-real-2-desktop',
  'hero-real-3-desktop',
  'real-reels-cinema',
  'banner-philosophy',
]);

/**
 * Optimizes only the requested image keys at build time so each Astro island
 * receives strictly the minimal URLs it renders (zero duplicated JSON props).
 */
export async function optimizeImagesForKeys(
  keys: readonly DaycareImageKey[],
  options?: { maxWidth?: number; quality?: number }
): Promise<Record<string, OptimizedImageAsset>> {
  const uniqueKeys = Array.from(new Set(keys));
  const result: Record<string, OptimizedImageAsset> = {};

  await Promise.all(
    uniqueKeys.map(async (key) => {
      const metadata = daycareImages[key];
      const defaultWidth = WIDE_KEYS.has(key) ? 1200 : Math.min(metadata.width, 800);
      const targetWidth = options?.maxWidth
        ? Math.min(metadata.width, options.maxWidth)
        : defaultWidth;
      const targetQuality = options?.quality ?? (WIDE_KEYS.has(key) ? 75 : 80);

      const optimized = await getImage({
        src: metadata,
        width: targetWidth,
        format: 'webp',
        quality: targetQuality,
      });

      result[key] = {
        src: optimized.src,
        width: Number(optimized.attributes.width ?? targetWidth),
        height: Number(optimized.attributes.height ?? metadata.height),
      };
    })
  );

  return result;
}
