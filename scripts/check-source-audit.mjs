import fs from 'node:fs';
const audit=JSON.parse(fs.readFileSync('src/data/source-audit.json','utf8'));
const pages=audit.reduce((n,x)=>n+(x.pages||0),0), textPages=audit.reduce((n,x)=>n+(x.extractedPages||0),0);
const checklist=fs.readFileSync('src/data/audit-checklist.md','utf8');
const expected=audit.length, actual=(checklist.match(/^### /gm)||[]).length;
if(expected!==35||pages!==402||textPages!==pages||actual!==expected){console.error({expected,actual,pages,textPages});process.exit(1)}
for(const x of audit){if(!fs.existsSync(x.output)){console.error(`Missing transcription: ${x.output}`);process.exit(1)}}
console.log(`Audited ${expected} PDF files; ${pages} pages contain extractable text. Visual comparison remains pending.`)
