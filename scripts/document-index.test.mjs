import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { prepareLessonContent } from '../src/utils/lesson-presentation.mjs';
import { renderDocumentContent } from '../src/utils/document-index.mjs';

test('turns numbered theory section titles into headings but leaves code examples alone', () => {
  const markdown = [
    '# Atributos en DOM',
    '',
    '1. INTRODUCCIÓN',
    '',
    '2. NORMAS DEL CODIGO EN',
    'JAVASCRIPT',
    '',
    '3. This is a long numbered paragraph that continues explaining a concept in detail and should not be turned into a section heading.',
    '',
    '4.4.3. Atributos en DOM',
    '',
    '```javascript',
    '4.4.4. This is text inside a code example',
    '```',
  ].join('\n');

  const prepared = prepareLessonContent(markdown, 'theory');

  assert.match(prepared, /^## 1\. INTRODUCCIÓN$/m);
  assert.match(prepared, /^## 2\. NORMAS DEL CODIGO EN JAVASCRIPT$/m);
  assert.match(prepared, /^3\. This is a long numbered paragraph/m);
  assert.match(prepared, /^### 4\.4\.3\. Atributos en DOM$/m);
  assert.match(prepared, /```javascript\n4\.4\.4\. This is text inside a code example\n```/);
  assert.doesNotMatch(prepared, /^### 4\.4\.4\./m);
});

test('formats numbered, uppercase, and first-page section labels', () => {
  const markdown = [
    '# Recursos',
    '> Página 1 · Recursos.pdf',
    '',
    'Enlaces de interés',
    '',
    '1. Introducción.',
    '',
    'Descripción de la sección.',
    '',
    '2. Creación de una expresión regular.',
    '',
    'SINTAXIS DEL DESARROLLO:',
    '',
    '3. This is a long numbered paragraph that continues explaining a concept in detail and should not be turned into a section heading.',
  ].join('\n');

  const prepared = prepareLessonContent(markdown, 'theory');

  assert.match(prepared, /^## Enlaces de interés$/m);
  assert.match(prepared, /^## 1\. Introducción\.$/m);
  assert.match(prepared, /^## 2\. Creación de una expresión regular\.$/m);
  assert.match(prepared, /^## SINTAXIS DEL DESARROLLO:$/m);
  assert.match(prepared, /^3\. This is a long numbered paragraph/m);
});

test('renders a table of contents with unique, accent-insensitive heading IDs', () => {
  const markdown = [
    '# Tema',
    '',
    '## Manipulación del DOM',
    '',
    '### Acceso a **atributos**',
    '',
    '## Manipulación del DOM',
    '',
    '## Código `API`',
    '',
    '```markdown',
    '## This is not a section heading',
    '```',
  ].join('\n');

  const { html, headings } = renderDocumentContent(markdown);

  assert.deepEqual(headings.map(({ text, depth, id }) => ({ text, depth, id })), [
    { text: 'Manipulación del DOM', depth: 2, id: 'manipulacion-del-dom' },
    { text: 'Acceso a atributos', depth: 3, id: 'acceso-a-atributos' },
    { text: 'Manipulación del DOM', depth: 2, id: 'manipulacion-del-dom-2' },
    { text: 'Código API', depth: 2, id: 'codigo-api' },
  ]);
  assert.match(html, /<h2 id="tema">Tema<\/h2>/);
  assert.match(html, /<h3 id="manipulacion-del-dom">Manipulación del DOM<\/h3>/);
  assert.match(html, /<h4 id="acceso-a-atributos">Acceso a <strong>atributos<\/strong><\/h4>/);
  assert.doesNotMatch(html, /<h1\b/);
  assert.doesNotMatch(html, /<h3 id="this-is-not-a-section-heading">/);
});

test('uses numbered sections and practice exercises as navigable headings', () => {
  const source = readFileSync(new URL('../src/content/lessons/tema-2-theory-02.md', import.meta.url), 'utf8')
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
  const courseSource = readFileSync(new URL('../src/content/lessons/tema-2-theory-03.md', import.meta.url), 'utf8')
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
  const regexSource = readFileSync(new URL('../src/content/lessons/tema-2-theory-05.md', import.meta.url), 'utf8')
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
  const tableSource = readFileSync(new URL('../src/content/lessons/tema-2-theory-07.md', import.meta.url), 'utf8')
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
  const linksSource = readFileSync(new URL('../src/content/lessons/tema-4-theory-02.md', import.meta.url), 'utf8')
    .replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
  const theory = renderDocumentContent(prepareLessonContent(source, 'theory'));
  const course = renderDocumentContent(prepareLessonContent(courseSource, 'theory'));
  const regex = renderDocumentContent(prepareLessonContent(regexSource, 'theory'));
  const table = renderDocumentContent(prepareLessonContent(tableSource, 'theory'));
  const links = renderDocumentContent(prepareLessonContent(linksSource, 'theory'));
  const practice = renderDocumentContent(prepareLessonContent([
    'Ejercicios:',
    '1.- Crear una aplicación.',
    '2.- Modificar el componente.',
  ].join('\n'), 'practice'));

  assert.ok(theory.headings.some(({ text }) => text === '4.4.3. Atributos en DOM'));
  assert.ok(theory.headings.some(({ text }) => text === '4.4.6. Atributos HTML y propiedades CSS en DOM'));
  assert.ok(course.headings.some(({ text }) => text === '1. INTRODUCCIÓN'));
  assert.ok(course.headings.some(({ text }) => text === '2. NORMAS DEL CODIGO EN JAVASCRIPT'));
  assert.ok(course.headings.some(({ text }) => text === '6. EVENTOS'));
  assert.ok(regex.headings.some(({ text }) => text === '1. Introducción.'));
  assert.ok(regex.headings.some(({ text }) => text === '4. Utilización de las expresiones regulares.'));
  assert.ok(table.headings.some(({ text }) => text === 'Tablas HTML en DOM'));
  assert.ok(links.headings.some(({ text }) => text === 'TUTORIALES BÁSICOS'));
  assert.ok(links.headings.some(({ text }) => text === 'TUTORIAL MEDIO-AVANZADO'));
  assert.deepEqual(practice.headings.map(({ text }) => text), ['Ejercicio 1', 'Ejercicio 2']);
});

test('falls back to the document title when there are no internal sections', () => {
  const { html, headings } = renderDocumentContent('# Documento breve\n\nUna sola sección de contenido.');

  assert.deepEqual(headings, [{ depth: 1, text: 'Documento breve', id: 'documento-breve' }]);
  assert.match(html, /<h2 id="documento-breve">Documento breve<\/h2>/);
});

test('starts embedded headings at h2 when source Markdown has no h1', () => {
  const { html } = renderDocumentContent('## Primera sección\n\n### Sección anidada');

  assert.match(html, /<h2 id="primera-seccion">Primera sección<\/h2>/);
  assert.match(html, /<h3 id="seccion-anidada">Sección anidada<\/h3>/);
});

test('normalizes heading gaps in source Markdown without changing document hierarchy', () => {
  const { html } = renderDocumentContent('# Documento\n\n### Primera sección\n\n#### Sección anidada');

  assert.match(html, /<h2 id="documento">Documento<\/h2>/);
  assert.match(html, /<h3 id="primera-seccion">Primera sección<\/h3>/);
  assert.match(html, /<h4 id="seccion-anidada">Sección anidada<\/h4>/);
});