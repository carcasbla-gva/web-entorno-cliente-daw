import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(/\.(png|jpe?g)$/i.test(p))files.push(p)}}walk('public/images');let failed=0;
for(const file of files){try{execFileSync(process.env.PDF_PYTHON||'python3',['-c',`from PIL import Image; import sys; p=sys.argv[1]; im=Image.open(p); im.thumbnail((1400,1400));\nif im.mode not in ('RGB','RGBA'): im=im.convert('RGB')\nim.save(p, optimize=True)`,file],{stdio:'ignore'});}catch{failed++}}
console.log(`Optimized ${files.length-failed}/${files.length} extracted images.`)
