export async function copyToClipboard(text, {
  clipboard = globalThis.navigator?.clipboard,
  document = globalThis.document,
} = {}) {
  try {
    if (!clipboard?.writeText) throw new Error('Clipboard API unavailable');
    await clipboard.writeText(text);
    return;
  } catch (clipboardError) {
    if (!document?.body || typeof document.execCommand !== 'function') throw clipboardError;

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-hidden', 'true');
    Object.assign(textarea.style, {
      position: 'fixed',
      left: '-9999px',
      top: '0',
      opacity: '0',
    });

    try {
      document.body.append(textarea);
      textarea.focus();
      textarea.select();
      if (!document.execCommand('copy')) throw clipboardError;
    } finally {
      textarea.remove();
    }
  }
}