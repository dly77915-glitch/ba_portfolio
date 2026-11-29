// SEO only: do not change publication, navigation, or locale fallback rendering.
import { projectPath } from './project-paths.mjs';

const published = item => item.status === 'published';
const present = value => typeof value === 'string' && value.trim().length > 0;
const translated = (vi, en) => present(vi) && vi.trim() !== (en ?? '').trim();

export function detailIndexable(item, blocks, lang, kind) {
  if (!published(item)) return false;
  if (lang === 'vi' && (!present(item.title_vi) || !present(item.summary_vi))) return false;
  return blocks.some(b => published(b) && b.owner_type === kind &&
    b.owner_id === item.id && b.locale === lang &&
    // A heading or a deferred attachment alone is not substantive content.
    !['heading', 'document'].includes(b.type));
}

export function indexableRoutes(data) {
  const paths = new Set(['/', '/projects/', '/credentials/', '/blog/']);
  const projects = data.projects.filter(published);
  const posts = data.posts.filter(published);
  const profile = data.profile;
  // EN-first: translated UI labels alone do not make a translated content page.
  if (profile && published(profile) && present(profile.headline_vi) && translated(profile.bio_vi, profile.bio_en)) paths.add('/vi/');
  if (projects.some(p => !p.parent_project_id && detailIndexable(p, data.blocks, 'vi', 'project'))) paths.add('/vi/projects/');
  if (posts.some(p => detailIndexable(p, data.blocks, 'vi', 'post'))) paths.add('/vi/blog/');
  if (data.credentials.some(c => published(c) && (translated(c.title_vi, c.title_en) || translated(c.description_vi, c.description_en)))) paths.add('/vi/credentials/');
  for (const [kind, items] of [['project', projects], ['post', posts]]) {
    for (const item of items) {
      const path = kind === 'project' ? projectPath(item, projects) : `/blog/${item.slug}/`;
      for (const lang of ['en', 'vi']) {
        if (detailIndexable(item, data.blocks, lang, kind)) paths.add((lang === 'vi' ? '/vi' : '') + path);
      }
    }
  }
  return [...paths].sort();
}

export function localeAlternates(path, indexable) {
  const en = path.startsWith('/vi/') ? path.slice(3) : path;
  const vi = '/vi' + en;
  if (!indexable.includes(en) || !indexable.includes(vi)) return [];
  return [{lang:'en',path:en}, {lang:'vi',path:vi}, {lang:'x-default',path:en}];
}

const xml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[ch]);
export function sitemapXml(paths, absoluteUrl) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map(path => `  <url><loc>${xml(absoluteUrl(path))}</loc></url>`).join('\n') + '\n</urlset>\n';
}
