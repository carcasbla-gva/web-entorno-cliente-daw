const button = document.querySelector('#theme-toggle');
let savedTheme;

try {
  savedTheme = localStorage.getItem('theme');
} catch {
  savedTheme = null;
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const isDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);
document.documentElement.classList.toggle('dark', isDark);

function updateThemeButton() {
  button?.setAttribute('aria-pressed', String(document.documentElement.classList.contains('dark')));
}

updateThemeButton();
button?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Theme changes still work if storage is unavailable.
  }
  updateThemeButton();
});