import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { parse } from 'yaml';
import { resolveSourcePath } from './copy-source-pdfs.mjs';

const root = new URL('../', import.meta.url);
const projectRoot = fileURLToPath(root);
const lessonsRoot = new URL('src/content/lessons/', root);
const sources = new Set();

for (const file of readdirSync(fileURLToPath(lessonsRoot)).filter((name) => name.endsWith('.md'))) {
  const raw = readFileSync(new URL(file, lessonsRoot), 'utf8');
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) continue;
  for (const source of parse(match[1]).sources ?? []) {
    if (/\.pdf$/i.test(source)) sources.add(source);
  }
}

test('resolves source filenames with different Unicode normalization', () => {
  const source = [...sources].find((item) => item.normalize('NFC') !== item.normalize('NFD'));
  assert.ok(source, 'expected a referenced PDF with a normalization-sensitive name');

  const sourceDirectory = path.dirname(path.resolve(projectRoot, source));
  const expectedFileName = readdirSync(sourceDirectory).find((name) =>
    name.normalize('NFC') === path.basename(source).normalize('NFC'));
  assert.ok(expectedFileName, `expected to find ${source} in its source directory`);

  const resolvedPath = resolveSourcePath(projectRoot, source);
  assert.equal(resolvedPath, path.join(sourceDirectory, expectedFileName));
  assert.ok(statSync(resolvedPath).isFile());
});

test('includes every referenced original PDF in the static site output', () => {
  assert.ok(sources.size > 0);

  for (const source of sources) {
    const originalPath = path.resolve(projectRoot, source);
    const copiedPath = path.resolve(projectRoot, 'dist/source-pdfs', source);
    assert.equal(statSync(copiedPath).size, statSync(originalPath).size, source);
  }
});

test('renders the original PDF viewer after the lesson transcription', () => {
  const pagePath = fileURLToPath(new URL('dist/tema/1/practica/tema-2-practice-04/index.html', root));
  const page = readFileSync(pagePath, 'utf8');

  assert.ok(page.indexOf('PDF original') > page.indexOf('FORMATO DE ENTREGA'));
  assert.ok(page.includes('src="/web-entorno-cliente-daw/source-pdfs/JavaScript/Practicas/PRACTICA1-JAVASCRIPT-DIURNO.pdf"'));
  assert.ok(page.includes('Abrir el PDF en una pestaña nueva'));
});