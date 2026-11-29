// Shared portable contract: also embedded verbatim in apps-script/Code.gs.
const F = (type, required = false) => ({type, required});
const S = F('string',true), O = F('string'), I = F('id',true), R = F('id'), D = F('date',true), OD = F('date'), U = F('url'), B = F('boolean',true), N = F('integer'), Q = F('integer',true), A = F('array',true);
const COMMON = {id:I,status:F('status',true)};
const CONTRACT = {
 Profile: {...COMMON,name_en:S,name_vi:S,headline_en:O,headline_vi:O,bio_en:O,bio_vi:O,interests_en:O,interests_vi:O,role_en:O,role_vi:O,affiliation_en:O,affiliation_vi:O,portrait_asset_id:R,brand_logo_asset_id:R,favicon_asset_id:R,cv_url:U,linkedin_url:U,github_url:U,email:F('email'),primary_cta_label_en:O,primary_cta_label_vi:O,primary_cta_url:F('cta_url'),secondary_cta_label_en:O,secondary_cta_label_vi:O,secondary_cta_url:F('cta_url')},
 Experience: {...COMMON,organization:S,logo_asset_id:R,role_en:S,role_vi:S,start_date:D,end_date:OD,ongoing:B,order:Q},
 Education: {...COMMON,institution_en:S,institution_vi:S,program_en:S,program_vi:S,start_date:D,end_date:OD,expected:B,logo_asset_id:R,order:Q},
 Projects: {...COMMON,slug:F('slug',true),title_en:S,title_vi:O,summary_en:S,summary_vi:O,category:F('category',true),topics_json:A,technologies_json:A,start_date:D,end_date:OD,featured:B,featured_order:N,thumbnail_asset_id:R,repo_url:U,seo_description_en:O,seo_description_vi:O,cover_asset_id:R,parent_project_id:R},
 Credentials: {...COMMON,title_en:S,title_vi:O,issuer:S,issue_date:D,expiry_date:OD,score:O,image_asset_id:R,verification_url:U,featured:B,featured_order:N,issuer_logo_asset_id:R,description_en:O,description_vi:O,skills_json:F('array')},
 Posts: {...COMMON,slug:F('slug',true),title_en:S,title_vi:O,summary_en:S,summary_vi:O,topics_json:A,published_date:D,updated_date:OD,seo_description_en:O,seo_description_vi:O},
 Blocks: {...COMMON,owner_type:F('owner',true),owner_id:I,locale:F('locale',true),order:Q,type:F('block',true),heading_level:N,anchor:R,text:O,asset_id:R,url:U,payload_json:F('object')},
 Assets: {...COMMON,kind:F('kind',true),public_url:F('url',true),alt_en:O,alt_vi:O,caption_en:O,caption_vi:O,width:N,height:N}
};
const KEYS={Profile:'profile',Experience:'experience',Education:'education',Projects:'projects',Credentials:'credentials',Posts:'posts',Blocks:'blocks',Assets:'assets'};
const ENUM={status:['published'],category:['Professional','Academic','Personal'],owner:['project','post'],locale:['en','vi'],block:['heading','markdown','image','gallery','gif','video','table','code','document','link','metric','quote'],kind:['image','gif','video','pdf','file']};
const plain = x => x!==null && typeof x==='object' && !Array.isArray(x);
const fail = location => { throw new Error('Invalid content: '+location); };
const localMedia = value => typeof value==='string' && /^\/?media\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:png|jpe?g|webp|avif|gif|ico|pdf|mp4|webm|txt|csv)$/i.test(value) && !value.includes('..');
// Portable HTTPS policy; no credentials, encoded controls, whitespace or ambiguous slashes.
const httpsUrl = value => typeof value==='string' && /^https:\/\/[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?(?::443)?(?:[/?#][^\s\\<>"'\x00-\x1f]*)?$/i.test(value) && !/%(?:0[0-9a-f]|1[0-9a-f]|7f|5c)/i.test(value);
const validUrl = v => localMedia(v)||httpsUrl(v);
// Only supported YouTube URL forms can produce an iframe; reconstruct from the ID.
function youtubeEmbedUrl(value){
 if(!httpsUrl(value))return null;
 const match=/^https:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/watch\?v=|(?:www\.)?youtube\.com\/embed\/|www\.youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})$/i.exec(value);
 return match?'https://www.youtube-nocookie.com/embed/'+match[1]:null;
}
// Keep direct MP4/WebM playback; never accept an arbitrary HTML page as video.
const videoUrl = v => !!youtubeEmbedUrl(v)|| (validUrl(v)&&/\.(?:mp4|webm)$/i.test(v.split(/[?#]/,1)[0]));
// CTA permits locale-neutral site routes, HTTPS and a bare mailto address only.
const internalCta = v => typeof v==='string' && /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(v) && !/^\/(?:vi|ba-portfolio|ba_portfolio)(?:\/|$)/.test(v);
const mailCta = v => typeof v==='string' && /^mailto:[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v);
const ctaUrl = v => internalCta(v)||httpsUrl(v)||mailCta(v);
function resolveCta(v,lang,base){
 if(!ctaUrl(v))return null;
 if(!internalCta(v))return v;
 return base.replace(/\/?$/, '/')+(lang==='vi'?'vi/':'')+v.slice(1);
}
function checkValue(v,f,loc){
 if(v===null){if(f.required)fail(loc);return;}
 if(f.type==='integer'){if(!Number.isSafeInteger(v)||v<0)fail(loc);return;}
 if(f.type==='boolean'){if(typeof v!=='boolean')fail(loc);return;}
 if(f.type==='array'){if(!Array.isArray(v)||!v.every(x=>typeof x==='string'&&x.trim()&&x.length<=250))fail(loc);return;}
 if(f.type==='object'){if(!plain(v))fail(loc);return;}
 if(typeof v!=='string'||!v.trim()||v.length>100000)fail(loc);
 if(ENUM[f.type]&&!ENUM[f.type].includes(v))fail(loc);
 if(f.type==='id'&&!/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(v))fail(loc);
 if(f.type==='slug'&&!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v))fail(loc);
 if(f.type==='date'){if(!/^\d{4}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/.test(v))fail(loc);if(v.length===10){const d=new Date(v+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==v)fail(loc);}}
 if(f.type==='url'&&!validUrl(v))fail(loc);
 if(f.type==='cta_url'&&!ctaUrl(v))fail(loc);
 if(f.type==='email'&&!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v))fail(loc);
}
function validateRow(row,tab,loc){
 if(!plain(row))fail(loc);
 const schema=CONTRACT[tab];
 if(Object.keys(row).some(k=>!Object.prototype.hasOwnProperty.call(schema,k)))fail(loc+' unknown field');
 for(const [k,f] of Object.entries(schema))checkValue(row[k]===undefined?null:row[k],f,loc+'.'+k);
 return row;
}
function assetRefs(data){
 const refs=[];const add=(id,kinds,loc)=>{if(id)refs.push([id,kinds,loc]);};
 const p=data.profile;add(p.portrait_asset_id,['image'],'Profile.portrait');add(p.brand_logo_asset_id,['image'],'Profile.logo');add(p.favicon_asset_id,['image'],'Profile.favicon');
 data.experience.forEach(r=>add(r.logo_asset_id,['image'],'Experience.logo'));data.education.forEach(r=>add(r.logo_asset_id,['image'],'Education.logo'));
 data.projects.forEach(r=>{add(r.thumbnail_asset_id,['image','gif'],'Projects.thumbnail');add(r.cover_asset_id,['image'],'Projects.cover');});data.credentials.forEach(r=>{add(r.image_asset_id,['image'],'Credentials.image');add(r.issuer_logo_asset_id,['image'],'Credentials.issuer_logo');});
 data.blocks.forEach(r=>{
  if(r.type==='gallery'){
   // Projection runs before validateSite. Only collect validated gallery IDs;
   // the same payload validation also runs on direct live JSON.
   validateGallery(r);
   r.payload_json.asset_ids.forEach(id=>add(id,['image'],'Blocks.gallery'));
  }else add(r.asset_id,r.type==='image'?['image']:r.type==='gif'?['gif']:r.type==='video'?['video']:['image','gif','video','pdf','file'],'Blocks.asset');
 });
 return refs;
}
function unique(rows,field,loc){const seen=new Set();for(const r of rows){if(seen.has(r[field]))fail(loc+' duplicate '+field);seen.add(r[field]);}}
function validateGallery(b){
 const loc='Blocks.'+b.id+'.gallery',p=b.payload_json;
 if(!plain(p)||Object.keys(p).some(k=>!['layout','asset_ids','caption_mode','caption_asset_ids'].includes(k)))fail(loc+'.payload_json');
 if(!['row','grid','featured-top','featured-left'].includes(p.layout))fail(loc+'.layout');
 if(!Array.isArray(p.asset_ids)||p.asset_ids.length<2)fail(loc+'.asset_ids');
 for(const id of p.asset_ids)checkValue(id,I,loc+'.asset_ids');
 if(new Set(p.asset_ids).size!==p.asset_ids.length)fail(loc+'.duplicate asset');
 if(['featured-top','featured-left'].includes(p.layout)&&![4,5].includes(p.asset_ids.length))fail(loc+'.image count');
 // Absent caption_mode preserves the V5 legacy combination of asset and group captions.
 if(Object.prototype.hasOwnProperty.call(p,'caption_mode')){
  if(!['shared','selected','individual','none'].includes(p.caption_mode))fail(loc+'.caption_mode');
  if(p.caption_mode==='shared'){checkValue(b.text??null,S,loc+'.shared caption');}
  else if(b.text!=null)fail(loc+'.unexpected group caption');
 }
 if(p.caption_mode==='selected'){
  if(!Array.isArray(p.caption_asset_ids)||!p.caption_asset_ids.length||new Set(p.caption_asset_ids).size!==p.caption_asset_ids.length||!p.caption_asset_ids.every(id=>p.asset_ids.includes(id)))fail(loc+'.caption_asset_ids');
 }else if(Object.prototype.hasOwnProperty.call(p,'caption_asset_ids'))fail(loc+'.unexpected caption_asset_ids');
 if(b.asset_id!=null||b.url!=null||b.heading_level!=null||b.anchor!=null)fail(loc+'.unexpected field');
}
function validateBlock(b){
 const loc='Blocks.'+b.id;const p=b.payload_json;
 const keys=(expected)=>{if(!plain(p)||Object.keys(p).some(k=>!expected.includes(k)))fail(loc+'.payload_json');};
 if(['heading','markdown','code','quote','metric','document','link'].includes(b.type)&&!b.text)fail(loc+'.text');
 if(b.type==='heading'&&(![2,3].includes(b.heading_level)||!b.anchor))fail(loc+'.heading');
 if(['image','gif','video'].includes(b.type)&&!b.asset_id)fail(loc+'.asset_id');
 if(['document','link'].includes(b.type)&&!b.asset_id&&!b.url)fail(loc+'.link');
 if(b.type==='gallery'){validateGallery(b);}
 else if(b.type==='table'){keys(['headers','rows']);if(!Array.isArray(p.headers)||!p.headers.length||!p.headers.every(x=>typeof x==='string')||!Array.isArray(p.rows)||!p.rows.every(r=>Array.isArray(r)&&r.length===p.headers.length&&r.every(x=>typeof x==='string')))fail(loc+'.table');}
 else if(b.type==='code'){keys(['language']);if(typeof p.language!=='string'||!p.language.trim())fail(loc+'.language');}
 else if(b.type==='metric'){keys(['value','context']);if(typeof p.value!=='string'||!p.value.trim()||typeof p.context!=='string'||!p.context.trim())fail(loc+'.metric');}
 else if(p!==null&&p!==undefined)fail(loc+'.unexpected payload');
}
function validateSite(data){
 if(!plain(data)||data.schemaVersion!==1||typeof data.generatedAt!=='string'||!Number.isFinite(Date.parse(data.generatedAt)))fail('envelope');
 if(Object.keys(data).some(k=>!['schemaVersion','generatedAt',...Object.values(KEYS)].includes(k)))fail('envelope unknown field');
 validateRow(data.profile,'Profile','Profile');
 for(const [tab,key] of Object.entries(KEYS)){if(tab==='Profile')continue;const rows=data[key];if(!Array.isArray(rows))fail(tab);rows.forEach((r,i)=>validateRow(r,tab,tab+'['+i+']'));unique(rows,'id',tab);}
 unique(data.projects,'slug','Projects');unique(data.posts,'slug','Posts');
 const byProjectId=new Map(data.projects.map(x=>[x.id,x]));
 for(const child of data.projects){
  if(!child.parent_project_id)continue;
  const parent=byProjectId.get(child.parent_project_id);
  if(!parent||parent.id===child.id||parent.parent_project_id)fail('Projects.parent_project_id must reference a published root project');
  if(child.featured)fail('Projects child cannot be featured');
 }
 // A listing route must never collide with a generated entity route.
 for(const r of [...data.projects,...data.posts])if(['index','404'].includes(r.slug))fail('reserved slug');
 const projects=new Set(data.projects.map(x=>x.id)), posts=new Set(data.posts.map(x=>x.id));
 const order=new Set(),anchors=new Set();
 for(const b of data.blocks){if(!(b.owner_type==='project'?projects:posts).has(b.owner_id))fail('orphan block');validateBlock(b);const key=[b.owner_type,b.owner_id,b.locale].join(':');const ord=key+':'+b.order;if(order.has(ord))fail('duplicate block order');order.add(ord);if(b.type==='heading'){const a=key+':'+b.anchor;if(anchors.has(a))fail('duplicate heading anchor');anchors.add(a);}}
 const assets=new Map(data.assets.map(a=>[a.id,a]));const refs=assetRefs(data);const used=new Set();for(const [id,kinds,loc] of refs){const a=assets.get(id);if(!a||!kinds.includes(a.kind))fail(loc+' missing or incompatible asset');used.add(id);}
 if(data.assets.some(a=>!used.has(a.id)))fail('orphan asset');
 for(const a of data.assets){if(a.kind==='video'&&!videoUrl(a.public_url))fail('Assets.video URL');if((a.width!==null&&a.width!==undefined&&a.width<1)||(a.height!==null&&a.height!==undefined&&a.height<1))fail('asset dimensions');}
 return data;
}
function normalizeCell(v,f,loc){
 if(v===''||v===null||v===undefined){if(f.type==='array')return [];return null;}
 if(v instanceof Date){fail(loc+' use plain text ISO date');}
 if(f.type==='array'||f.type==='object'){try{return typeof v==='string'?JSON.parse(v):v;}catch{fail(loc+' JSON');}}
 if(f.type==='boolean'||f.type==='integer')return v;
 if(typeof v!=='string')fail(loc+' expected text');return v.trim();
}
function projectRows(tables,generatedAt){
 const data={schemaVersion:1,generatedAt};
 for(const [tab,key] of Object.entries(KEYS)){
  if(!Array.isArray(tables[tab]))fail(tab+' missing');
  const published=tables[tab].filter(r=>r.status==='published');
  const rows=published.map((r,i)=>Object.fromEntries(Object.entries(CONTRACT[tab]).map(([k,f])=>[k,normalizeCell(r[k],f,tab+'['+i+'].'+k)])));
  if(tab==='Profile'){if(rows.length!==1)fail('exactly one published Profile');data.profile=rows[0];}else data[key]=rows;
 }
 // Never output a published block whose parent is not published.
 const p=new Set(data.projects.map(x=>x.id)),q=new Set(data.posts.map(x=>x.id));
 data.blocks=data.blocks.filter(b=>(b.owner_type==='project'?p:b.owner_type==='post'?q:new Set()).has(b.owner_id));
 const used=new Set(assetRefs(data).map(x=>x[0]));data.assets=data.assets.filter(a=>used.has(a.id));
 return validateSite(data);
}

// OWNER ONLY: run once from the Apps Script editor of a private workbook.
// Does not overwrite nonempty headers or existing data. Never invoked by doGet.
function setupWorkbook() {
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 if(!ss)throw new Error('Open Apps Script from the target workbook.');
 // Validate all existing headers before adding or editing anything.
 for(const [tab,schema] of Object.entries(CONTRACT)){
  const sheet=ss.getSheetByName(tab);if(!sheet||sheet.getLastRow()===0)continue;
  const expected=Object.keys(schema);const actual=sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0];
  if(expected.some((h,i)=>actual[i]!==h)||actual.length!==expected.length)throw new Error('Header mismatch: '+tab+'; no changes made.');
 }
 for(const [tab,schema] of Object.entries(CONTRACT)){
  const sheet=ss.getSheetByName(tab)||ss.insertSheet(tab);const headers=Object.keys(schema);
  if(sheet.getMaxColumns()<headers.length)sheet.insertColumnsAfter(sheet.getMaxColumns(),headers.length-sheet.getMaxColumns());
  if(sheet.getLastRow()===0){sheet.getRange(1,1,1,headers.length).setValues([headers]);sheet.setFrozenRows(1);sheet.getRange(1,1,1,headers.length).setFontWeight('bold');}
  // Keep ISO dates and identifiers as text, not locale-dependent Date objects.
  headers.forEach((h,i)=>{const f=schema[h];const col=sheet.getRange(2,i+1,sheet.getMaxRows()-1,1);if(!['integer','boolean'].includes(f.type))col.setNumberFormat('@');if(h==='status')col.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['draft','published','archived'],true).setAllowInvalid(false).build());if(f.type==='boolean')col.setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().setAllowInvalid(false).build());});
 }
 PropertiesService.getScriptProperties().setProperty('CONTENT_SPREADSHEET_ID',ss.getId());
}
function readTables_(){
 const id=PropertiesService.getScriptProperties().getProperty('CONTENT_SPREADSHEET_ID');if(!id)throw new Error('Workbook not configured');
 const ss=SpreadsheetApp.openById(id);const tables={};
 for(const [tab,schema] of Object.entries(CONTRACT)){
  const sheet=ss.getSheetByName(tab);if(!sheet)throw new Error('Missing tab '+tab);
  const headers=Object.keys(schema),values=sheet.getDataRange().getValues();const actual=values.shift()||[];
  const legacyProfile=tab==='Profile'&&JSON.stringify(actual)===JSON.stringify(headers.slice(0,-6));
  const legacyCredentials=tab==='Credentials'&&JSON.stringify(actual)===JSON.stringify(headers.slice(0,-4));
  const legacyProjects=tab==='Projects'&&[1,2].some(n=>JSON.stringify(actual)===JSON.stringify(headers.slice(0,-n)));
  if(!legacyProfile&&!legacyCredentials&&!legacyProjects&&(headers.some((h,i)=>actual[i]!==h)||actual.length!==headers.length))throw new Error('Header mismatch '+tab);
  tables[tab]=values.map(row=>Object.fromEntries(headers.map((h,i)=>[h,row[i]])));
 }
 return tables;
}
// Read-only anonymous projection; errors never include private values or spreadsheet identifiers.
function doGet(){
 let result;
 try{result=projectRows(readTables_(),new Date().toISOString());}catch(e){console.warn(String(e.message||'Invalid content'));result={error:'CONTENT_NOT_READY'};}
 return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
// OWNER ONLY: verify without publishing or logging content.
function validateWorkbook(){const d=projectRows(readTables_(),new Date().toISOString());console.log('Valid published content. Projects: '+d.projects.length+'; posts: '+d.posts.length+'; assets: '+d.assets.length);}

// Owner-only additive migration. Existing data and column positions are preserved.
function migrateProfileCta(){
 const id=PropertiesService.getScriptProperties().getProperty('CONTENT_SPREADSHEET_ID');
 if(!id)throw new Error('Workbook not configured');
 const ss=SpreadsheetApp.openById(id);
 const lock=LockService.getScriptLock();lock.waitLock(30000);
 try{
  const expected=Object.keys(CONTRACT.Profile), old=expected.slice(0,-6);
  const sheet=ss.getSheetByName('Profile');if(!sheet)throw new Error('Missing Profile');
  const actual=sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0];
  if(JSON.stringify(actual)===JSON.stringify(expected)){console.log('CTA columns already present.');return;}
  if(JSON.stringify(actual)!==JSON.stringify(old))throw new Error('Unexpected Profile headers; no changes made.');
  // Validate old workbook headers before mutation.
  for(const [tab,schema] of Object.entries(CONTRACT)){
   if(tab==='Profile')continue;
   const sh=ss.getSheetByName(tab);if(!sh)throw new Error('Missing '+tab);
   const h=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
   if(JSON.stringify(h)!==JSON.stringify(Object.keys(schema)))throw new Error('Header mismatch '+tab);
  }
  if(sheet.getMaxColumns()<expected.length)sheet.insertColumnsAfter(sheet.getMaxColumns(),expected.length-sheet.getMaxColumns());
  sheet.getRange(2,old.length+1,sheet.getMaxRows()-1,6).setNumberFormat('@');
  sheet.getRange(1,old.length+1,1,6).setValues([expected.slice(-6)]).setFontWeight('bold');
  SpreadsheetApp.flush();console.log('CTA migration complete: V:AA; existing values preserved.');
 }finally{lock.releaseLock();}
}
