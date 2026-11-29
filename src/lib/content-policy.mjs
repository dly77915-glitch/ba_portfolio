import { validateSite } from './contract.mjs';
export function chooseContentMode(mode, dev) {
 const value=mode ?? 'live';
 if(value==='fixture'&&dev)return 'fixture';
 if(value==='fixture')throw new Error('Fixture is development-only. Production build requires live content.');
 if(value!=='live')throw new Error('Invalid CONTENT_MODE.');
 return 'live';
}
export async function fetchLive(endpoint, fetcher=fetch){
 if(typeof endpoint!=='string'||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint))throw new Error('Set CONTENT_API_URL to your deployed Apps Script /exec URL.');
 let payload;
 try {
  const response=await fetcher(endpoint,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{accept:'application/json'}});
  if(!response.ok)throw new Error('HTTP failure');
  const text=await response.text();if(text.length>5_000_000)throw new Error('Payload too large');payload=JSON.parse(text);
 } catch {throw new Error('Live content fetch failed. Check Apps Script deployment and permissions.');}
 return validateSite(payload);
}
