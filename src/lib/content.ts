/**
 * Content adapter — Phase 01 fixture mode.
 *
 * Returns typed empty-state data so the UI can be built against
 * the real schema without a live Google Sheets endpoint.
 *
 * Phase 04 will add the live adapter; this module's interface must not change.
 */

import type { SiteData } from './validation';

export const FIXTURE_DATA: SiteData = {
  schemaVersion: 1,
  generatedAt: '2026-01-01T00:00:00Z',
  profile: null,
  experience: [],
  education: [],
  projects: [],
  credentials: [],
  posts: [],
  blocks: [],
  assets: [],
};

/**
 * Load content.
 * In fixture mode (default for Phase 01), returns static data.
 * Set CONTENT_MODE=live in the environment for the live adapter (Phase 04).
 */
export async function loadContent(): Promise<SiteData> {
  const mode = import.meta.env.CONTENT_MODE ?? 'fixture';
  if (mode === 'live') {
    // Live adapter implemented in Phase 04.
    throw new Error('Live adapter not yet implemented. Set CONTENT_MODE=fixture.');
  }
  return FIXTURE_DATA;
}
