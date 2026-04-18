/**
 * usePexelsImage — Backward-compatible re-export.
 *
 * This file now delegates to the new Smart Image System.
 * Existing components that import from './usePexelsImage' will
 * automatically use the full extraction → scoring → fallback pipeline.
 */

export { usePexelsImage } from './useProductImage';
