import type { SiteData, Project, Post, Block, Locale, OwnerType } from './validation';
export function detailIndexable(item: Project | Post, blocks: readonly Block[], lang: Locale, kind: OwnerType): boolean;
export function indexableRoutes(data: SiteData): string[];
export function localeAlternates(path: string, indexable: readonly string[]): {lang: 'en' | 'vi' | 'x-default'; path: string}[];
export function sitemapXml(paths: readonly string[], absoluteUrl: (path: string) => string): string;
