import type { SiteData } from './validation';
export function chooseContentMode(mode:unknown,dev:boolean): 'live'|'fixture';
export function fetchLive(endpoint:unknown,fetcher?:typeof fetch):Promise<SiteData>;
