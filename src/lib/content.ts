import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { SiteData } from './validation';
import { validateSite, localMedia } from './contract.mjs';
import { BASE } from './urls';
import { chooseContentMode, fetchLive } from './content-policy.mjs';

export const isFixture = import.meta.env.DEV && (process.env.CONTENT_MODE ?? import.meta.env.CONTENT_MODE) === 'fixture';
let snapshot: Promise<SiteData> | undefined;
function resolveUrls(data: SiteData): SiteData {
 const fix = (v: string|null|undefined) => {
  if(typeof v === 'string' && localMedia(v)){
   const path=v.replace(/^\//,'');
   if(!isFixture && path.startsWith('media/__preview/')) throw new Error('UI preview media cannot be published.');
   return BASE + path;
  }
  return v ?? null;
 };
 data.assets.forEach(a=>{a.public_url=fix(a.public_url)!;});
 if(data.profile) data.profile.cv_url=fix(data.profile.cv_url);
 data.blocks.forEach(b=>{b.url=fix(b.url);});
 data.projects.forEach(p=>{p.repo_url=fix(p.repo_url);});
 data.credentials.forEach(c=>{c.verification_url=fix(c.verification_url);});
 if(data.profile){data.profile.linkedin_url=fix(data.profile.linkedin_url);data.profile.github_url=fix(data.profile.github_url);}
 return data;
}
async function fetchContent(): Promise<SiteData> {
 const mode=chooseContentMode(process.env.CONTENT_MODE ?? import.meta.env.CONTENT_MODE, import.meta.env.DEV);
 if(mode==='fixture'){
  const { fixture }=await import('../data/dev-fixture');
  const data=resolveUrls(validateSite(structuredClone(fixture)));
  // Development-only images: avoid static endpoint routing differences in dev.
  for(const asset of data.assets){
   const match=asset.public_url.startsWith(BASE+'media/__preview/') && /^([a-z-]+\.png)$/.exec(asset.public_url.slice((BASE+'media/__preview/').length));
   if (match && match[1]) {
    const bytes = await readFile(resolve('public/media/__preview', match[1]));
    asset.public_url = 'data:image/png;base64,' + bytes.toString('base64');
   }
  }
  return data;
 }
 const endpoint=process.env.CONTENT_API_URL ?? import.meta.env.CONTENT_API_URL;
 const data=await fetchLive(endpoint);
 const urls=[...data.assets.map(a=>a.public_url),data.profile?.cv_url,data.profile?.linkedin_url,data.profile?.github_url,...data.blocks.map(b=>b.url),...data.projects.map(p=>p.repo_url),...data.credentials.map(c=>c.verification_url)];
 if(urls.some(v=>typeof v==='string'&&/^\/?media\/drive-sync\//i.test(v))) throw new Error('Legacy generated media path is not supported.');
 if(data.assets.some(a=>new URL(a.public_url,'https://local.invalid').hostname==='drive.google.com')) throw new Error('Use a public image delivery URL instead of a Drive sharing link.');
 return resolveUrls(data);
}
export async function loadContent(): Promise<SiteData> {
 // Per build/dev server snapshot: restart dev server after editing Sheets.
 snapshot ??= fetchContent();
 return snapshot;
}
