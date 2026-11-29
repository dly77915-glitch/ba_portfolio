import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { loadContent } from '../../lib/content';
import { BASE } from '../../lib/urls';
import { localMedia } from '../../lib/contract.mjs';
const prefix=BASE+'media/';
async function approvedPaths(){
 const d=await loadContent();
 const urls=[...d.assets.map(a=>a.public_url),d.profile?.cv_url,d.profile?.linkedin_url,d.profile?.github_url,...d.blocks.map(b=>b.url),...d.projects.map(p=>p.repo_url),...d.credentials.map(c=>c.verification_url)];
 return [...new Set(urls.filter((v):v is string=>typeof v==='string'&&v.startsWith(prefix)&&localMedia(v.slice(BASE.length))).map(v=>v.slice(prefix.length)))];
}
export const getStaticPaths: GetStaticPaths = async()=> (await approvedPaths()).map(path=>({params:{path}}));
const types:Record<string,string>={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.ico':'image/x-icon','.pdf':'application/pdf','.mp4':'video/mp4','.webm':'video/webm','.txt':'text/plain','.csv':'text/csv'};
export const GET: APIRoute=async({params})=>{
 const path=params.path;
 if(!path||!(await approvedPaths()).includes(path))return new Response('Not found',{status:404});
 const root=await realpath(resolve('public/media'));
 const file=await realpath(resolve(root,path));
 if(!file.startsWith(root+sep))throw new Error('Media path outside approved directory.');
 const bytes=await readFile(file);
 return new Response(new Uint8Array(bytes).buffer,{headers:{'Content-Type':types[extname(file).toLowerCase()]??'application/octet-stream'}});
};
