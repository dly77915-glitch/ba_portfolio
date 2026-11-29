#!/usr/bin/env python3
"""Read-only post-build SEO audit of the generated static HTML and sitemap."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET
import sys

class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.head=False; self.canon=[]; self.robots=[]; self.alts={}; self.meta={}; self.title=''; self.in_title=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='head': self.head=True
        if not self.head: return
        if tag=='title': self.in_title=True
        if tag=='link' and a.get('rel')=='canonical': self.canon.append(a.get('href',''))
        if tag=='link' and a.get('rel')=='alternate' and a.get('hreflang'): self.alts[a['hreflang']]=a.get('href','')
        if tag=='meta':
            self.meta[a.get('name') or a.get('property')]=a.get('content','')
            if a.get('name')=='robots': self.robots.append(a.get('content',''))
    def handle_endtag(self, tag):
        if tag=='head': self.head=False
        if tag=='title': self.in_title=False
    def handle_data(self, data):
        if self.in_title: self.title+=data

dist=Path('dist'); errors=[]; pages={}; excluded=[]
if not (dist/'sitemap.xml').is_file() or not (dist/'robots.txt').is_file(): sys.exit('FAIL: build sitemap.xml / robots.txt missing')
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
locations=[n.text for n in ET.parse(dist/'sitemap.xml').findall('s:url/s:loc',ns)]
if len(locations)!=len(set(locations)): errors.append('Duplicate sitemap URLs')
root=Head(); root.feed((dist/'index.html').read_text())
if len(root.canon)!=1: sys.exit('FAIL: homepage canonical missing or duplicated')
base=root.canon[0]
if not base.endswith('/') or urlsplit(base).scheme!='https': errors.append('Invalid HTTPS canonical base')
for f in sorted(dist.rglob('*.html')):
    h=Head(); h.feed(f.read_text()); rel=f.relative_to(dist).as_posix()
    path=rel[:-len('index.html')] if rel.endswith('index.html') else rel
    expected=base+path
    if rel!='404.html' and h.canon!=[expected]: errors.append(f'{rel}: canonical mismatch {h.canon}')
    if rel!='404.html' and h.meta.get('og:url')!=expected: errors.append(f'{rel}: og:url mismatch')
    noindex=any('noindex' in v.lower().split(',') or 'noindex' in v.lower() for v in h.robots)
    if rel=='404.html' and not noindex: errors.append('404 must be noindex')
    if noindex:
        excluded.append(rel)
        if h.alts: errors.append(f'{rel}: noindex page has hreflang')
    else:
        pages[expected]=h
        if not h.title.strip() or not h.meta.get('description','').strip(): errors.append(f'{rel}: missing title or description')
        if not h.meta.get('og:title','').strip() or not h.meta.get('og:description','').strip(): errors.append(f'{rel}: missing Open Graph metadata')
for link,h in pages.items():
    for lang,target in h.alts.items():
        if target not in pages or pages[target].alts!=h.alts: errors.append(f'{link}: nonreciprocal or non-indexable alternate {lang}')
    if h.alts and (set(h.alts)!={'en','vi','x-default'} or link not in h.alts.values() or h.alts.get('x-default')!=h.alts.get('en')): errors.append(f'{link}: invalid alternate set')
if set(locations)!=set(pages): errors.append(f'Sitemap mismatch: extra={sorted(set(locations)-set(pages))}; missing={sorted(set(pages)-set(locations))}')
if f'Sitemap: {base}sitemap.xml' not in (dist/'robots.txt').read_text().splitlines(): errors.append('robots.txt sitemap URL mismatch')
print(f'HTML: {len(pages)+len(excluded)} | Indexable: {len(pages)} | Noindex: {len(excluded)} | Sitemap: {len(locations)}')
for p in sorted(pages): print('INDEX',p)
for p in excluded: print('NOINDEX',p)
for err in errors: print('FAIL',err)
if errors: sys.exit(1)
print('SEO static audit PASS')
