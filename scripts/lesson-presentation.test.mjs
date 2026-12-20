import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { marked } from 'marked';
import { parse } from 'yaml';
import { prepareLessonContent } from '../src/utils/lesson-presentation.mjs';

const root = new URL('../', import.meta.url);

function readLesson(name) {
  const raw = readFileSync(new URL(`src/content/lessons/${name}`, root), 'utf8');
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  assert.ok(match, `${name} should include frontmatter`);
  return parse(match[1]);
}

function readLessonBody(name) {
  const raw = readFileSync(new URL(`src/content/lessons/${name}`, root), 'utf8');
  return raw.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
}

function readBuiltPage(path) {
  return readFileSync(fileURLToPath(new URL(`dist/${path}`, root)), 'utf8');
}

test('marks numbered practice prompts as exercise headings', () => {
  const markdown = [
    'INTRODUCCIÓN',
    'Copied explanation that should be discarded.',
    'Ejercicios:',
    '1.- Crear una aplicación.',
    '2º) Modificar el componente.',
  ].join('\n');
  const prepared = prepareLessonContent(markdown, 'practice');

  assert.match(prepared, /^### Ejercicio 1$/m);
  assert.match(prepared, /^### Ejercicio 2$/m);
  assert.doesNotMatch(prepared, /INTRODUCCIÓN|Copied explanation/);
});

test('leaves ordinary theory prose unchanged', () => {
  const markdown = 'JavaScript se ejecuta en el navegador cuando ocurre un evento.\n';

  assert.equal(prepareLessonContent(markdown, 'theory'), markdown);
});

test('formats JavaScript examples in theory transcriptions as code blocks', async () => {
  const markdown = [
    'Sintaxis de una función:',
    '',
    'function saludar() {',
    '    alert("Hola");',
    '}',
    '',
    'Este párrafo explica cómo llamar a la función.',
  ].join('\n');
  const prepared = prepareLessonContent(markdown, 'theory');
  const html = await marked.parse(prepared);

  assert.match(html, /<pre><code class="language-javascript">[\s\S]*function saludar\(\)/);
  assert.match(html, /alert\(&quot;Hola&quot;\);/);
  assert.match(html, /Este párrafo explica cómo llamar a la función\./);
  assert.match(html, /<\/code><\/pre>\s*<p>Este párrafo explica/);
});

test('keeps PDF-wrapped JavaScript alert strings inside the code block', async () => {
  const markdown = [
    'function mostrarMensaje() {',
    'alert("Un mensaje que continúa',
    'en la línea siguiente");',
    '}',
  ].join('\n');
  const html = await marked.parse(prepareLessonContent(markdown, 'theory'));

  assert.match(html, /<pre><code class="language-javascript">[\s\S]*alert\(&quot;Un mensaje que continúa en la línea siguiente&quot;\);[\s\S]*<\/code><\/pre>/);
  assert.doesNotMatch(html, /<p>en la línea siguiente/);
});

test('keeps wrapped JavaScript arguments and continuations in code blocks', async () => {
  const markdown = [
    'var color = window.getComputedStyle(element,',
    "'').getPropertyValue('color');",
    'alert("Global " +global +',
    '+local);',
    'alert("A message split at a PDF page',
    '> Página 2 · ejemplo.pdf',
    'boundary");',
  ].join('\n');
  const html = await marked.parse(prepareLessonContent(markdown, 'theory'));
  const code = [...html.matchAll(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)]
    .map((match) => match[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'"))
    .join('\n');

  assert.ok(code.includes("getComputedStyle(element, '').getPropertyValue('color');"));
  assert.ok(code.includes('alert("Global " +global + +local);'));
  assert.ok(code.includes('boundary");'));
  assert.doesNotMatch(html, /<p>boundary/);
});

test('keeps wrapped code fragments from source PDFs inside code blocks', async () => {
  const snippets = [
    ['tema-2-theory-01.md', 'mensajes");'],
    ['tema-2-theory-02.md', "'').getPropertyValue('color');"],
    ['tema-2-theory-03.md', '+local_uno);'],
    ['tema-2-theory-03.md', 'caja”);'],
    ['tema-2-theory-03.md', 'botón");'],
    ['tema-2-theory-03.md', 'milisegundos);'],
    ['tema-2-theory-03.md', '+urlactual);'],
    ['tema-2-theory-03.md', '+urlantes);'],
    ['tema-2-theory-03.md', '"+contra.charAt(0));'],
    ['tema-3-theory-03.md', 'llevarte a DesarrolloWeb.com");'],
  ];

  for (const [file, snippet] of snippets) {
    const markdown = prepareLessonContent(readLessonBody(file), 'theory');
    const html = await marked.parse(markdown);
    const code = [...html.matchAll(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)]
      .map((match) => match[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'))
      .join('\n');

    assert.ok(code.includes(snippet), `${file} should keep ${snippet} inside a code block`);
  }
});

test('renders the complete alert example inside a code block on the reported page', () => {
  const page = readBuiltPage('tema/1/teoria/tema-2-theory-01/index.html');
  const codeBlocks = [...page.matchAll(/<pre\b[\s\S]*?<\/pre>/g)]
    .map((match) => match[0].replace(/<[^>]*>/g, '').replace(/&quot;/g, '"'));
  const paragraphs = [...page.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .map((match) => match[1].replace(/<[^>]*>/g, '').replace(/&quot;/g, '"'));

  assert.ok(codeBlocks.some((block) => block.includes('alert("Has pulsado el ratón y por eso se muestran estos mensajes");')));
  assert.ok(paragraphs.every((paragraph) => !paragraph.includes('mensajes");')));
});

test('formats escaped HTML examples from source PDFs as code blocks', async () => {
  const markdown = [
    'Ejemplo de estructura HTML:',
    '',
    '&lt;html>',
    '  &lt;body>',
    '  &lt;/body>',
    '&lt;/html>',
  ].join('\n');
  const prepared = prepareLessonContent(markdown, 'theory');
  const html = await marked.parse(prepared);

  assert.match(html, /<pre><code class="language-html">[\s\S]*&lt;html&gt;/);
  assert.match(html, /&lt;body&gt;/);
});

test('formats code examples in actual source PDF transcriptions', async () => {
  const javascript = await marked.parse(prepareLessonContent(readLessonBody('tema-2-theory-03.md'), 'theory'));
  const dom = await marked.parse(prepareLessonContent(readLessonBody('tema-2-theory-07.md'), 'theory'));
  const attributes = prepareLessonContent(readLessonBody('tema-2-theory-02.md'), 'theory');
  const htmlExamples = prepareLessonContent(readLessonBody('tema-2-theory-05.md'), 'theory');
  const jquery = prepareLessonContent(readLessonBody('tema-3-theory-03.md'), 'theory');
  const htmlCodeBlocks = [...htmlExamples.matchAll(/```html\n([\s\S]*?)\n```/g)].map((match) => match[1]);
  const jqueryCodeBlocks = [...jquery.matchAll(/```javascript\n([\s\S]*?)\n```/g)].map((match) => match[1]);
  const phpCodeBlocks = [...jquery.matchAll(/```php\n([\s\S]*?)\n```/g)].map((match) => match[1]);

  assert.match(javascript, /<pre><code class="language-html">[\s\S]*&lt;html&gt;/);
  assert.match(javascript, /<pre><code class="language-javascript">[\s\S]*function nombre_funcion/);
  assert.match(dom, /<pre><code class="language-javascript">[\s\S]*var tabla = document\.getElementById/);
  const attributeCodeBlocks = [...attributes.matchAll(/```javascript\n([\s\S]*?)\n```/g)].map((match) => match[1]);
  assert.ok(attributeCodeBlocks.some((block) => block.includes('p.attributes.getNamedItem("id").nodeValue = "preintroduccion";')),
    'DOM attribute assignments should be included in JavaScript code blocks');
  assert.ok(attributeCodeBlocks.some((block) => block.includes('else if(elemento.currentStyle) {')
    && block.includes('valor = elemento.currentStyle[propiedadCss];')),
  'else-if branches should remain in their JavaScript code block');
  assert.ok(jqueryCodeBlocks.some((block) => block.includes('$("#capa").mouseenter(function(evento){')
    && block.includes('$("#mensaje").css("display", "block");')
    && block.includes('$("#capa").mouseleave(function(evento){')
    && block.includes('});')), 'jQuery event handlers should be formatted as one JavaScript code block');
  assert.ok(htmlCodeBlocks.some((block) => block.includes('<!--\nfunction validatePass(campo) {')
    && block.includes('//-->')), 'HTML comments should not split embedded script examples');
  assert.ok(phpCodeBlocks.some((block) => block.includes('<?php')
    && block.includes('sleep(3);')
    && block.includes('?>')), 'PHP examples should be formatted as PHP code blocks');
  assert.doesNotMatch(await marked.parse(jquery), /<p>(?:\}\);|\}\)\(jQuery\);)<\/p>/, 'jQuery closing lines should not render as plain paragraphs');
});

test('formats hyphenated exercise numbers with clear headings', async () => {
  const markdown = '1.-Crear una aplicación.\n2.-Modificar el componente.';
  const prepared = prepareLessonContent(markdown, 'practice');
  const html = await marked.parse(prepared);

  assert.match(prepared, /^### Ejercicio 1\n\nCrear una aplicación\.$/m);
  assert.match(prepared, /^### Ejercicio 2\n\nModificar el componente\.$/m);
  assert.match(html, /<h3>Ejercicio 1<\/h3>/);
  assert.doesNotMatch(html, /\p{Extended_Pictographic}/u);
});

test('shows only exercise prompts from a practice transcription', () => {
  const markdown = [
    'INTRODUCCIÓN',
    'Long copied explanation that should not appear.',
    'Los ejercicios que debéis entregar son los siguientes:',
    '1º) Crear un formulario básico.',
    '   - Validar los campos antes de enviarlo.',
    '2.- Crear una segunda página.',
    'MATERIALES',
    'Editor de texto y navegador.',
    'FORMATO DE ENTREGA',
    'Enviar un fichero comprimido.',
  ].join('\n');
  const prepared = prepareLessonContent(markdown, 'practice');

  assert.doesNotMatch(prepared, /INTRODUCCIÓN|Long copied explanation|MATERIALES|FORMATO DE ENTREGA/);
  assert.match(prepared, /### Ejercicio 1/);
  assert.match(prepared, /Validar los campos antes de enviarlo/);
  assert.match(prepared, /### Ejercicio 2/);
});

test('extracts exercise sections from every source practice document', () => {
  const directory = fileURLToPath(new URL('src/content/lessons/', root));
  const files = readdirSync(directory).filter((file) => file.endsWith('.md'));
  const practiceFiles = files.filter((file) => {
    const lesson = readLesson(file);
    return lesson.type === 'practice' && Boolean(lesson.source);
  });

  assert.ok(practiceFiles.length > 0);
  for (const file of practiceFiles) {
    const prepared = prepareLessonContent(readLessonBody(file), 'practice');
    assert.ok(prepared.trim(), `${file} should retain its exercise prompts`);
    assert.doesNotMatch(prepared, /^\s*(?:INTRODUCCIÓN|MATERIALES|CRITERIOS DE EVALUACIÓN|FORMATO DE ENTREGA|> Página \d+.*?)\s*$/im, `${file} should exclude copied context and delivery details`);
    assert.doesNotMatch(prepared, /\p{Extended_Pictographic}/u, `${file} should not add decorative emoji to exercises`);
  }
});

test('provides short summaries for the three longest theory transcriptions', () => {
  const documents = [
    'tema-2-theory-03.md',
    'tema-2-theory-06.md',
    'tema-3-theory-03.md',
  ];

  for (const document of documents) {
    const summary = readLesson(document).summary;
    assert.ok(Array.isArray(summary) && summary.length >= 3, `${document} needs a reading summary`);
    assert.ok(summary.every((item) => item.split(/\s+/).length <= 35), `${document} summary bullets should stay concise`);
  }
});

test('provides a concise summary for every source theory document', () => {
  const directory = fileURLToPath(new URL('src/content/lessons/', root));
  const files = readdirSync(directory).filter((file) => file.endsWith('.md'));
  const theoryFiles = files.filter((file) => {
    const lesson = readLesson(file);
    return lesson.type === 'theory' && Boolean(lesson.source);
  });

  for (const file of theoryFiles) {
    const { summary } = readLesson(file);
    assert.ok(Array.isArray(summary) && summary.length > 0, `${file} needs a concise summary`);
    assert.ok(summary.every((item) => item.split(/\s+/).length <= 35), `${file} summary bullets should stay concise`);
  }
});

test('shows a presentation on each of the six topic pages', () => {
  for (let topic = 1; topic <= 6; topic += 1) {
    assert.match(readBuiltPage(`tema/${topic}/index.html`), /Presentación del tema/, `topic ${topic} needs a presentation`);
  }
});

test('presents each topic as one integrated overview without repeated focus cards', () => {
  assert.doesNotMatch(readBuiltPage('index.html'), /Vas a ver:/);

  for (let topic = 1; topic <= 6; topic += 1) {
    const page = readBuiltPage(`tema/${topic}/index.html`);
    const presentation = page.match(/<section[^>]*aria-labelledby="topic-presentation-heading">([\s\S]*?)<\/section>/)?.[1];

    assert.ok(presentation, `topic ${topic} needs a presentation section`);
    assert.equal((presentation.match(/<p\b/g) ?? []).length, 2, `topic ${topic} should have one overview paragraph`);
    assert.doesNotMatch(presentation, /Vas a ver|<ul\b/, `topic ${topic} should not show repeated focus cards`);
  }
});

test('keeps long transcriptions collapsed below their summaries and PDF sources', () => {
  for (const path of [
    'tema/1/teoria/tema-2-theory-03/index.html',
    'tema/1/teoria/tema-2-theory-06/index.html',
    'tema/3/teoria/tema-3-theory-03/index.html',
  ]) {
    const page = readBuiltPage(path);
    assert.match(page, /Resumen de lectura/);
    assert.match(page, /<details/);
    assert.match(page, /Transcripción completa/);
    assert.match(page, /PDF original/);
  }
});

test('renders practice headings without decorative emoji', () => {
  const page = readBuiltPage('tema/2/practica/tema-4-practice-01/index.html');

  assert.ok(page.includes('Ejercicio 1'));
  assert.doesNotMatch(page, /\p{Extended_Pictographic}/u);
  assert.ok(page.includes('Realizar un ejercicio similar al ejemplo guía'));
  assert.doesNotMatch(page, /INTRODUCCIÓN|MATERIALES|FORMATO DE ENTREGA/);
});