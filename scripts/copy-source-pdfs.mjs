import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

export function resolveSourcePath(root, sourcePath) {
  const rootPath = path.resolve(root);
  const targetPath = path.resolve(rootPath, sourcePath);
  const relativePath = path.relative(rootPath, targetPath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error(`PDF source must stay inside the project: ${sourcePath}`);
  }

  let resolvedPath = rootPath;
  for (const segment of relativePath.split(path.sep)) {
    const entries = fs.readdirSync(resolvedPath);
    const matchedSegment = entries.find((entry) => entry === segment)
      ?? entries.find((entry) => entry.normalize('NFC') === segment.normalize('NFC'));
    if (!matchedSegment) return path.join(resolvedPath, segment);
    resolvedPath = path.join(resolvedPath, matchedSegment);
  }

  return resolvedPath;
}

function copySourcePdfs(root) {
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
      const inputPath = resolveSourcePath(root, sourcePath);
      const outputPath = path.resolve(outputDirectory, sourcePath);
      const outputRelativePath = path.relative(outputDirectory, outputPath);

      if (outputRelativePath.startsWith('..') || path.isAbsolute(outputRelativePath)) {
        throw new Error(`PDF output must stay inside the source directory: ${source}`);
      }
      if (!fs.statSync(inputPath).isFile()) throw new Error(`PDF source is not a file: ${source}`);

      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.copyFileSync(inputPath, outputPath);
      sources.add(sourcePath);
    }
  }

  return sources.size;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const copiedSources = copySourcePdfs(process.cwd());
  console.log(`Copied ${copiedSources} original PDF files to public/source-pdfs.`);
}