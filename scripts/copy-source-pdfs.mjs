import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const root = process.cwd();
const lessonsDirectory = path.join(root, 'src/content/lessons');
const outputDirectory = path.join(root, 'public/source-pdfs');
const sources = new Set();

for (const file of fs.readdirSync(lessonsDirectory).filter((name) => name.endsWith('.md'))) {
  const raw = fs.readFileSync(path.join(lessonsDirectory, file), 'utf8');
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) continue;

  for (const source of parse(match[1]).sources ?? []) {
    if (typeof source !== 'string' || !/\.pdf$/i.test(source)) continue;

    const sourcePath = path.normalize(source);
    const inputPath = path.resolve(root, sourcePath);
    const outputPath = path.resolve(outputDirectory, sourcePath);
    const inputRelativePath = path.relative(root, inputPath);
    const outputRelativePath = path.relative(outputDirectory, outputPath);

    if (inputRelativePath.startsWith('..') || path.isAbsolute(inputRelativePath)) {
      throw new Error(`PDF source must stay inside the project: ${source}`);
    }
    if (outputRelativePath.startsWith('..') || path.isAbsolute(outputRelativePath)) {
      throw new Error(`PDF output must stay inside the source directory: ${source}`);
    }
    if (!fs.statSync(inputPath).isFile()) throw new Error(`PDF source is not a file: ${source}`);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.copyFileSync(inputPath, outputPath);
    sources.add(sourcePath);
  }
}

console.log(`Copied ${sources.size} original PDF files to public/source-pdfs.`);