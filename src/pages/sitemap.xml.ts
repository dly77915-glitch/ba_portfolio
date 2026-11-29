import type { APIRoute } from 'astro';
import { loadContent, isFixture } from '@lib/content';
import { indexableRoutes, sitemapXml } from '@lib/seo-policy.mjs';
import { url } from '@lib/urls';
export const prerender = true;
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Missing canonical site URL');
  const paths = isFixture ? [] : indexableRoutes(await loadContent());
  return new Response(sitemapXml(paths, path => new URL(url(path), site).href), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
