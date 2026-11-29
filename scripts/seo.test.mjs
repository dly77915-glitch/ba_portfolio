import test from 'node:test';
import assert from 'node:assert/strict';
import { detailIndexable, indexableRoutes, localeAlternates, sitemapXml } from '../src/lib/seo-policy.mjs';
const entry=(id,extra={})=>({id,slug:id,status:'published',title_en:id,summary_en:'English summary',...extra});
const block=(id,kind='project',locale='en',extra={})=>({owner_id:id,owner_type:kind,locale,status:'published',type:'markdown',...extra});
const data=()=>({profile:{status:'published',headline_en:'Hello',bio_en:'English biography'},projects:[entry('root'),entry('child',{parent_project_id:'root'}),entry('draft',{status:'draft'})],posts:[entry('note')],credentials:[],blocks:[block('root'),block('note','post'),block('draft')]});
test('EN-only portfolio excludes empty child, draft and untranslated VI routes',()=>{
  assert.deepEqual(indexableRoutes(data()),['/','/blog/','/blog/note/','/credentials/','/projects/','/projects/root/']);
});
test('empty root and post and heading-only or document-only content excluded',()=>{
  const d=data(); d.blocks=[block('root','project','en',{type:'heading'}),block('note','post','en',{type:'document'})];
  assert.equal(detailIndexable(d.projects[0],d.blocks,'en','project'),false);
  assert.deepEqual(indexableRoutes(d),['/','/blog/','/credentials/','/projects/']);
});
test('published child with content uses nested path; draft block ignored',()=>{
  const d=data(); d.blocks.push(block('child','project','en',{status:'draft'}));
  assert.ok(!indexableRoutes(d).includes('/projects/root/child/'));
  d.blocks.push(block('child')); assert.ok(indexableRoutes(d).includes('/projects/root/child/'));
});
test('VI detail requires title, summary and substantive VI block',()=>{
  const d=data(); const p=d.posts[0]; p.title_vi='Bài viết'; p.summary_vi='Tóm tắt';
  assert.ok(!indexableRoutes(d).includes('/vi/blog/note/'));
  d.blocks.push(block('note','post','vi'));
  assert.ok(indexableRoutes(d).includes('/vi/blog/note/'));
  assert.ok(indexableRoutes(d).includes('/vi/blog/'));
  p.summary_vi=null; assert.ok(!indexableRoutes(d).includes('/vi/blog/note/'));
});
test('VI home and credentials require real localized content rather than UI labels',()=>{
  const d=data(); d.profile.headline_vi='Xin chào'; d.profile.bio_vi=d.profile.bio_en;
  d.credentials=[entry('cert',{title_vi:'cert'})];
  assert.ok(!indexableRoutes(d).includes('/vi/')); assert.ok(!indexableRoutes(d).includes('/vi/credentials/'));
  d.profile.bio_vi='Giới thiệu'; d.credentials[0].description_vi='Mô tả';
  assert.ok(indexableRoutes(d).includes('/vi/')); assert.ok(indexableRoutes(d).includes('/vi/credentials/'));
});
test('hreflang reciprocal, self-referential, x-default only for valid pair',()=>{
  const routes=['/','/vi/','/projects/'];
  const expected=[{lang:'en',path:'/'},{lang:'vi',path:'/vi/'},{lang:'x-default',path:'/'}];
  assert.deepEqual(localeAlternates('/',routes),expected); assert.deepEqual(localeAlternates('/vi/',routes),expected);
  assert.deepEqual(localeAlternates('/projects/',routes),[]);
});
test('sitemap XML uses supplied deployment base, escapes XML, never invents URLs',()=>{
  const s=sitemapXml(['/','/projects/root/'],p=>'https://example.test/base'+p+'?a=1&b=2');
  assert.match(s,/https:\/\/example\.test\/base\/projects\/root\/\?a=1&amp;b=2/);
  assert.equal((s.match(/<loc>/g)||[]).length,2);
  assert.ok(!s.includes('/vi/'));
  assert.equal((sitemapXml([],p=>p).match(/<loc>/g)||[]).length,0);
});
