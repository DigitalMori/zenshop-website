/**
 * Build-time access to the public ZenShop Workshop catalog.
 * The Workshop does not allow cross-origin reads, so the count is fetched while the site is built
 * (the deploy workflow also rebuilds daily to keep it current).
 */
import { site } from '../data/site';

export interface WorkshopStats {
  plugins: number;
}

const TIMEOUT_MS = 10_000;

function isCatalog(value: unknown): value is { plugins: unknown[] } {
  return typeof value === 'object' && value !== null && Array.isArray((value as { plugins?: unknown }).plugins);
}

let cached: Promise<WorkshopStats | null> | undefined;

/** Number of published plugins, or null when the Workshop cannot be reached (the build never fails on it). */
export function getWorkshopStats(): Promise<WorkshopStats | null> {
  cached ??= (async () => {
    try {
      const response = await fetch(`${site.links.workshop}/api/v1/catalog`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const body: unknown = await response.json();
      if (!isCatalog(body)) throw new Error('unexpected catalog format');
      return { plugins: body.plugins.length };
    } catch (error) {
      console.warn(`[workshop] plugin count unavailable, using the fallback: ${(error as Error).message}`);
      return null;
    }
  })();
  return cached;
}
