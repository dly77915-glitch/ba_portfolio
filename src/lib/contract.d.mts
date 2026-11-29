import type { SiteData } from './validation';
export const CONTRACT: Record<string,Record<string,{type:string;required:boolean}>>;
export const KEYS: Record<string,string>;
export function localMedia(v:unknown): boolean;
export function httpsUrl(v:unknown): boolean;
export function validUrl(v:unknown): boolean;
export function validateSite(v:unknown): SiteData;
export function projectRows(tables:Record<string,unknown[]>,generatedAt:string): SiteData;

export function resolveCta(v:unknown,lang: "en"|"vi",base:string): string|null;

export function youtubeEmbedUrl(v:unknown): string|null;
