import type { Project, Post, Block, Locale } from './validation';
export function sortProjects(items: readonly Project[]): Project[] {
  return items.filter(x=>x.status==='published').sort((a,b)=>(b.end_date??b.start_date).localeCompare(a.end_date??a.start_date)||a.id.localeCompare(b.id));
}
export function sortPosts(items: readonly Post[]): Post[] {
  return items.filter(x=>x.status==='published').sort((a,b)=>b.published_date.localeCompare(a.published_date)||a.id.localeCompare(b.id));
}
export function hasTranslation(item: Project|Post, blocks: readonly Block[], lang: Locale, kind: 'project'|'post'): boolean {
  return lang==='en'||Boolean(item.title_vi&&item.summary_vi&&blocks.some(b=>b.owner_type===kind&&b.owner_id===item.id&&b.locale==='vi'&&b.status==='published'));
}
export function adjacent(items: readonly (Project|Post)[], slug:string, blocks:readonly Block[], lang:Locale, kind:'project'|'post') {
  const index=items.findIndex(x=>x.slug===slug);
  if(index<0) return {previous:undefined,next:undefined};
  const eligible=(x:Project|Post)=>x.status==='published'&&hasTranslation(x,blocks,lang,kind);
  return {previous:items.slice(0,index).reverse().find(eligible),next:items.slice(index+1).find(eligible)};
}
export function formatReadingDate(value:string, lang:Locale):string {
  const [y,m,d]=value.split('-');
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  if(!m) return y??value;
  if(lang==='vi') return d?`${d}/${m}/${y}`:`Th${Number(m)} ${y}`;
  const month=months[Number(m)-1]??m;
  return d?`${month} ${d}, ${y}`:`${month} ${y}`;
}
