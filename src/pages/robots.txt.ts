import type { APIRoute } from 'astro';
import { isFixture } from '@lib/content';
import { url } from '@lib/urls';
export const prerender = true;
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Missing canonical site URL');
  // GitHub project site: this file is under the base, not the origin root.
  // Do not disallow public noindex pages: crawlers must see the meta robots tag.
  const text = isFixture ? 'User-agent: *\nDisallow: /\n' :
    `User-agent: *\nDisallow:\nSitemap: ${new URL(url('/sitemap.xml'), site).href}\n`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
