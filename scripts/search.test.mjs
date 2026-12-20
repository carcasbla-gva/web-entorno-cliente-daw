import assert from 'node:assert/strict';
import test from 'node:test';
import { createSearchIndex, normalizeSearchText, searchEntries } from '../src/utils/search.mjs';

const topics = [{
  id: 1,
  sourceTopic: 2,
  title: 'JavaScript',
  description: 'Fundamentos del lenguaje.',
  presentation: 'Variables, funciones y estructuras de control.',
}];

const lessons = [
  {
    id: 'javascript-dom',
    data: {
      topic: 2,
      type: 'theory',
      title: 'Document Object Model',
      description: 'Manipulación del DOM.',
      summary: ['Acceso y modificación de elementos.'],
      source: 'JavaScript/Teoria/DOM.pdf',
      content: 'La manipulación del árbol DOM permite cambiar los elementos de una página.',
    },
  },
  {
    id: 'javascript-index',
    data: {
      topic: 2,
      type: 'theory',
      title: 'Índice de teoría',
      description: 'Índice sin documento fuente.',
      source: undefined,
      content: 'Este contenido no tiene que aparecer como resultado.',
    },
  },
];

test('normalizes accents, case, and repeated whitespace', () => {
  assert.equal(normalizeSearchText('  ÁRBOL   del DOM  '), 'arbol del dom');
});

test('builds topic and source-document entries with base-aware destinations', () => {
  const index = createSearchIndex(topics, lessons, '/curso/');

  assert.equal(index.length, 2);
  assert.equal(index[0].href, '/curso/tema/1/');
  assert.equal(index[1].href, '/curso/tema/1/teoria/javascript-dom/');
  assert.equal(index[1].topicTitle, 'JavaScript');
  assert.equal(index[1].category, 'Teoría');
});

test('finds concepts throughout lesson text without requiring accents or exact phrases', () => {
  const index = createSearchIndex(topics, lessons, '/');

  assert.deepEqual(searchEntries(index, 'manipulacion ARBOL').map((entry) => entry.id), ['javascript-dom']);
  assert.deepEqual(searchEntries(index, 'javascript').map((entry) => entry.id), ['topic-1', 'javascript-dom']);
  assert.deepEqual(searchEntries(index, 'manipulacion concepto-inexistente'), []);
  assert.deepEqual(searchEntries(index, '   '), []);
});