// Restricted Markdown: escape all source HTML; allow only HTTPS/base-relative links.
const escape = (s:string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
import { httpsUrl, localMedia } from './contract.mjs';
import { BASE } from './urls';
export function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (httpsUrl(value)) return value;
  if (localMedia(value)) return BASE + value.replace(/^\//,'');
  if (value.startsWith(BASE) && localMedia(value.slice(BASE.length))) return value;
  return null;
}
function inline(s:string):string {
  // Parse tokens before escaping; never interpret input as HTML.
  const re = /`([^`\n]+)`|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
  let result='', pos=0;
  for (const m of s.matchAll(re)) {
    const i=m.index ?? 0; result+=escape(s.slice(pos,i));
    const href=safeUrl(m[5]);
    result+=m[1] ? `<code>${escape(m[1])}</code>` : m[2] ? `<strong>${escape(m[2])}</strong>` : m[3] ? `<em>${escape(m[3])}</em>` : href ? `<a href="${escape(href)}">${escape(m[4]??'')}</a>` : escape(m[0]);
    pos=i+m[0].length;
  }
  return result+escape(s.slice(pos));
}
export function markdown(text:string):string {
  return text.replace(/\r\n/g,'\n').split(/\n\s*\n/).filter(Boolean).map(chunk=>{
    const lines=chunk.split('\n');
    if(lines.every(l=>/^\s*[-*] /.test(l))) return `<ul>${lines.map(l=>`<li>${inline(l.replace(/^\s*[-*] /,''))}</li>`).join('')}</ul>`;
    if(lines.every(l=>/^\s*\d+\. /.test(l))) return `<ol>${lines.map(l=>`<li>${inline(l.replace(/^\s*\d+\. /,''))}</li>`).join('')}</ol>`;
    return `<p>${lines.map(inline).join(' ')}</p>`;
  }).join('');
}
