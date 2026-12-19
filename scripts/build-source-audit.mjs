import fs from 'node:fs';
const items=JSON.parse(fs.readFileSync('src/data/source-audit.json','utf8'));
let out='# Revisión de documentos fuente\n\n> Las casillas indican cotejo humano del Markdown contra todas las páginas originales. No marcar completado sin comparar visualmente cada página. La extracción automática encontró texto en todas las páginas, pero no verifica fidelidad semántica, formato de tablas, código ni contexto de imágenes.\n\n';
for(const topic of [1,2,3,4,5,6]) {
 out+=`## Tema ${topic}\n\n`;
 for(const item of items.filter(x=>x.topic===topic)) {
   const type=item.type==='practice'?'Práctica':'Teoría';
   out+=`### ${type} — ${item.source}\n\n- Estado: Pendiente de cotejo visual\n- Páginas: ${item.pages??'No disponible'} (${item.extractedPages??0} con texto extraíble)\n- Markdown integrado: \`src/content/lessons/tema-${topic}-${item.type}.md\`\n- [ ] Revisar estructura y orden de páginas\n- [ ] Comparar texto, tablas y código con el original\n- [ ] Revisar imágenes, diagramas y elementos visuales\n- [ ] Verificar transcripción completa\n\n`;
 }
}
fs.writeFileSync('src/data/audit-checklist.md',out);
