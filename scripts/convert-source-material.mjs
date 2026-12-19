import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const roots = [
  ['Herramientas Frontend', 1], ['JavaScript', 2], ['JQuery', 3],
  ['Ajax', 4], ['Typescript', 5], ['Angular', 6],
];
const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const yaml = (s) => JSON.stringify(s);
function markdownEscape(value) { return value.replace(/\|/g, '\\|').replace(/\r/g,''); }
function stripMarkdownHeader(content) { const i=content.indexOf('\n---\n'); if(i<0) return content; let body=content.slice(i+5).trimStart(); body=body.replace(/^# .*?(?:\r?\n)+/,''); body=body.replace(/^> Transcripción automática[^\n]*\n(?:\s*\n)?/,''); return body.trim(); }
function convertPdf(file) {
  const bundledPoppler = '/Users/carlitic/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/poppler/poppler/bin/pdftotext';
  const command = process.env.PDFTOTEXT || (fs.existsSync(bundledPoppler) ? bundledPoppler : 'pdftotext');
  const raw = execFileSync(command, ['-layout', '-enc', 'UTF-8', file, '-'], { encoding:'utf8' });
  const parts = raw.replace(/\u0000/g, '').split('\f');
  if (parts.at(-1)?.trim() === '') parts.pop();
  const pageCount = parts.length;
  let out = '', extractedPages=0;
  for (let i=0;i<parts.length;i++) {
    const number=i+1;
    const body=parts[i].trim();
    if (body) extractedPages++;
    out += `\n\n<!-- Página ${number}: ${path.basename(file)} -->\n\n${body.replace(/\n{3,}/g,'\n\n')}`;
  }
  return { text: out.trim(), pageCount, extractedPages };
}
function convertOdt(file) {
  const xml=execFileSync('unzip',['-p',file,'content.xml'],{encoding:'utf8'});
  return xml.replace(/<text:h[^>]*>/g,'\n\n## ').replace(/<\/text:h>/g,'\n\n').replace(/<text:p[^>]*>/g,'\n\n').replace(/<\/text:p>/g,'').replace(/<text:line-break\s*\/>/g,'\n').replace(/<text:tab\s*\/>/g,'\t').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/<[^>]+>/g,'').trim();
}

function classify(file) {
 const name=path.basename(file).toLowerCase();
 if (/enlace|interes/.test(name)) return 'links';
 if (/anexo|avanzado|ejemplo|atributos en dom|tablas html|ampliaci|accesoajax|plantilla/.test(name)) return 'supplement';
 return 'primary';
}
const manifest=[];
for (const [folder, topic] of roots) {
 const files=[];
 function walk(dir) { for(const ent of fs.readdirSync(dir,{withFileTypes:true})) { const p=path.join(dir,ent.name); if(ent.isDirectory()) walk(p); else if(/\.pdf$/i.test(ent.name)) files.push(p); } }
 walk(folder);
 const sections={theory:[],practice:[]};
 for (const file of files.sort((a,b)=>a.localeCompare(b,'es'))) {
  const type=/practica/i.test(file)?'practice':'theory';
  let conversion;
  try { conversion=file.toLowerCase().endsWith('.pdf')?convertPdf(file):{text:convertOdt(file),pageCount:null,extractedPages:null}; }
  catch(err) { manifest.push({topic,source:file,status:'error',error:String(err)}); continue; }
  const kind=classify(file);
  if(kind==='supplement' && type==='practice') { /* retain as practice content */ }
  const slug=slugify(path.basename(file,path.extname(file)));
  const output=`src/data/transcriptions/tema-${topic}-${slug}.md`;
  const original=path.relative('.',file).split(path.sep).join('/');
  let title=path.basename(file,path.extname(file)).replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
  let frontmatter=`---\ntitle: ${yaml(title)}\ntopic: ${topic}\ntype: ${yaml(type)}\ndescription: ${yaml(`Transcripción de ${title}`)}\norder: ${sections[type].length+1}\nsources:\n  - ${yaml(original)}\nsourceKind: ${yaml(kind)}\nsourcePages: ${conversion.pageCount ?? 0}\nextractedPages: ${conversion.extractedPages ?? 0}\nconversionStatus: ${yaml('text-extracted-review-required')}\n---\n\n# ${title}\n\n> Transcripción automática del texto extraíble del original. Pendiente de cotejo visual, tablas, código e imágenes. El cotejo final se registra en la lista de revisión del proyecto.\n\n${(conversion.text || '> Este archivo no contiene texto extraíble. Requiere revisión manual/OCR.').replace(/<!-- Página (\d+): ([^>]+) -->/g, '> Página $1 · $2').replace(/(?<!\n)\n(?!\n)/g,'  \n').replace(/</g,'&lt;').replace(/&(?!lt;|gt;|amp;|quot;|#\d+;)/g,'&amp;')}\n`;
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,frontmatter);
  sections[type].push({source:original,output,kind,pages:conversion.pageCount,extractedPages:conversion.extractedPages});
  manifest.push({topic,source:original,output,type,kind,pages:conversion.pageCount,extractedPages:conversion.extractedPages,status:'text-extracted-review-required'});
 }
}
fs.writeFileSync('src/data/source-audit.json',JSON.stringify(manifest,null,2)+'\n');
const grouped = new Map();
for (const item of manifest.filter(x=>x.output)) {
 const key=`${item.topic}:${item.type}`;
 if(!grouped.has(key)) grouped.set(key, []); grouped.get(key).push(item);
}
for(const [key, items] of grouped) {
 const [topic,type]=key.split(':');
 const sectionTitle=`Tema ${topic} ${type==='theory'?'· Teoría':'· Práctica'}`;
 const sources=items.map(x=>`  - ${yaml(x.source)}`).join('\n');
 const indexOutput=`src/content/lessons/tema-${topic}-${type}.md`;
 const indexText=`---\ntitle: ${yaml(sectionTitle)}\ntopic: ${topic}\ntype: ${yaml(type)}\ndescription: ${yaml(sectionTitle+' — índice de documentos fuente.')}\norder: ${type==='theory'?1:2}\nsources:\n${sources}\n---\n\n# ${sectionTitle}\n\nSeleccioná un documento para abrirlo en una página independiente. El contenido es una transcripción automática pendiente de cotejo visual con el PDF original.\n`;
 fs.mkdirSync(path.dirname(indexOutput),{recursive:true}); fs.writeFileSync(indexOutput,indexText);
 for (let index=0; index<items.length; index++) {
  const item=items[index];
  const sourceFile=fs.readFileSync(item.output,'utf8');
  const content=stripMarkdownHeader(sourceFile);
  const title=path.basename(item.source,path.extname(item.source)).replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
  const documentOutput=`src/content/lessons/tema-${topic}-${type}-${String(index+1).padStart(2,'0')}.md`;
  const documentText=`---\ntitle: ${yaml(title)}\ntopic: ${topic}\ntype: ${yaml(type)}\ndescription: ${yaml(`Transcripción de ${title}; cotejo visual pendiente.`)}\norder: ${index+1}\nsources:\n  - ${yaml(item.source)}\nsource: ${yaml(item.source)}\nsourcePages: ${item.pages||0}\nextractedPages: ${item.extractedPages||0}\nconversionStatus: ${yaml('text-extracted-review-required')}\n---\n\n# ${title}\n\n> Fuente: \`${item.source}\` · ${item.pages||'?'} páginas; ${item.extractedPages||0} con texto extraíble. Transcripción automática pendiente de cotejo visual.\n\n${content}\n`;
  fs.writeFileSync(documentOutput,documentText);
 }
}
 console.log(`Converted ${manifest.filter(x=>x.output).length} documents; ${manifest.filter(x=>x.status==='error').length} errors.`);
