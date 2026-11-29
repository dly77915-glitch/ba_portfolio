// Display policy only. All content and raw tags remain in the Sheet/API.
const acronyms = {erp:'ERP',crm:'CRM',edtech:'EdTech',ai:'AI',sql:'SQL',api:'API',bpmn:'BPMN',uml:'UML',srs:'SRS',ux:'UX',ui:'UI',it:'IT',hr:'HR',sap:'SAP',kpi:'KPI',rpa:'RPA',bi:'BI',aws:'AWS',html:'HTML',css:'CSS',javascript:'JavaScript',typescript:'TypeScript',postgresql:'PostgreSQL',odoo:'Odoo',toeic:'TOEIC'};
const key = value => String(value??'').trim().toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ');
const domains = new Set(['erp','crm','edtech','e commerce','ecommerce','logistics','supply chain','supply chain management','retail','healthcare','fintech','education','enterprise systems','manufacturing','human resources','finance','marketing','data analytics','information systems']);
const competencies = new Set(['business analysis','process modeling','process modelling','process automation','requirements analysis','requirements engineering','product discovery','solution design','product management','data modeling','data modelling','data analysis','user research','software testing','project management','business process management','fit gap analysis','systems analysis','process','research']);
function splitTag(value){const s=String(value??'').trim();const match=/^(domain|competency|topic|technology|skill):\s*(.+)$/i.exec(s);return {type:match?.[1].toLowerCase()??null,value:match?.[2].trim()??s};}
export function metadataLabel(value){const {value:s}=splitTag(value);if(!s)return '';return s.replace(/[-_]+/g,' ').trim().split(/\s+/).map(w=>(Object.hasOwn(acronyms,w.toLowerCase())?acronyms[w.toLowerCase()]:(w===w.toLowerCase()?w[0].toUpperCase()+w.slice(1):w))).join(' ');}
const normalized = value => ' '+key(value).replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' ';
const inTitle=(label,title)=>normalized(title).includes(normalized(label));
function uniqueLabels(values){const seen=new Set();return values.filter(v=>{const k=key(v);if(!k||seen.has(k))return false;seen.add(k);return true;});}
export function topicLabels(values,limit,title=''){return uniqueLabels((values??[]).map(metadataLabel)).filter(v=>!inTitle(v,title)).slice(0,limit);}
export function skillLabels(values,title=''){return topicLabels(values,3,title);}
export function projectMetadata(project,surface,lang='en'){
 const title=lang==='vi'?(project.title_vi??project.title_en):project.title_en;
 const category=lang==='vi'?({Academic:'Học thuật',Professional:'Công việc',Personal:'Cá nhân'}[project.category]??project.category):project.category;
 const technology=new Set((project.technologies_json??[]).map(x=>key(metadataLabel(x))));
 const classified=(project.topics_json??[]).map(raw=>{const {type,value}=splitTag(raw);const k=key(value);return {type:type??(domains.has(k)?'domain':competencies.has(k)?'competency':null),label:metadataLabel(value)};}).filter(x=>x.label&&!technology.has(key(x.label)));
 // Category and domain identify the content even if the domain occurs in its title.
 // A competency repeated in the title is redundant. Unknown legacy tags are filter-only.
 const domain=classified.find(x=>x.type==='domain')?.label;
 const primary=classified.find(x=>x.type==='competency')?.label;
 const competency=primary&&!inTitle(primary,title)&&key(primary)!==key(domain)?primary:undefined;
 return uniqueLabels([category,domain,...(surface==='home'?[]:[competency])].filter(Boolean));
}
