import { copyToClipboard } from './copy-to-clipboard.js';

document.querySelectorAll('.prose pre').forEach((pre) => {
  if (pre.querySelector('button.code-copy-button')) return;
  const code = pre.querySelector('code');
  if (!code) return;

  const button = document.createElement('button');
  button.className = 'code-copy-button';
  button.type = 'button';
  button.textContent = 'Copiar código';
  button.setAttribute('aria-label', 'Copiar bloque de código');
  button.setAttribute('aria-live', 'polite');
  pre.classList.add('code-block');
  pre.append(button);

  let resetTimer;
  button.addEventListener('click', async () => {
    window.clearTimeout(resetTimer);
    button.disabled = true;
    button.textContent = 'Copiando…';

    try {
      await copyToClipboard(code.textContent ?? '');
      button.textContent = 'Copiado';
    } catch {
      button.textContent = 'No se pudo copiar';
    }

    resetTimer = window.setTimeout(() => {
      button.textContent = 'Copiar código';
      button.disabled = false;
    }, 1800);
  });
});