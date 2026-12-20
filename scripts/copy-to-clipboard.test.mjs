import assert from 'node:assert/strict';
import test from 'node:test';
import { copyToClipboard } from '../src/scripts/copy-to-clipboard.js';

function createFallbackDocument(copySucceeds = true) {
  let textarea;
  let copiedText;
  let removed = false;

  return {
    document: {
      body: {
        append(element) {
          textarea = element;
        },
      },
      createElement(tagName) {
        assert.equal(tagName, 'textarea');
        return {
          style: {},
          setAttribute() {},
          focus() {},
          select() {},
          remove() {
            removed = true;
          },
        };
      },
      execCommand(command) {
        assert.equal(command, 'copy');
        copiedText = textarea.value;
        return copySucceeds;
      },
    },
    get copiedText() {
      return copiedText;
    },
    get removed() {
      return removed;
    },
  };
}

test('copies code using the Clipboard API when available', async () => {
  let copiedText;
  await copyToClipboard('const answer = 42;', {
    clipboard: { writeText: async (text) => { copiedText = text; } },
  });
  assert.equal(copiedText, 'const answer = 42;');
});

test('falls back to a temporary textarea when the Clipboard API is unavailable', async () => {
  const fallback = createFallbackDocument();
  const code = 'const answer = 42;\nconsole.log(answer);';

  await copyToClipboard(code, {
    clipboard: null,
    document: fallback.document,
    isSecureContext: false,
  });

  assert.equal(fallback.copiedText, code);
  assert.equal(fallback.removed, true);
});

test('falls back when the Clipboard API rejects the copy request', async () => {
  const fallback = createFallbackDocument();
  const code = 'console.log("fallback");';

  await copyToClipboard(code, {
    clipboard: { writeText: async () => { throw new Error('Permission denied'); } },
    document: fallback.document,
    isSecureContext: true,
  });

  assert.equal(fallback.copiedText, code);
  assert.equal(fallback.removed, true);
});

test('removes the temporary textarea when the fallback cannot copy', async () => {
  const fallback = createFallbackDocument(false);

  await assert.rejects(copyToClipboard('code', {
    clipboard: null,
    document: fallback.document,
  }));

  assert.equal(fallback.removed, true);
});