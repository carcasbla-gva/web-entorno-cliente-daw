import { searchEntries } from '../utils/search.mjs';

const searchInput = document.querySelector('#content-search');
const searchStatus = document.querySelector('#search-status');
const searchResults = document.querySelector('#search-results');
const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

if (searchInput instanceof HTMLInputElement && searchStatus && searchResults) {
  let searchIndexRequest;

  searchInput.addEventListener('input', async () => {
    const query = searchInput.value.trim();
    if (!query) {
      searchResults.replaceChildren();
      searchResults.hidden = true;
      searchResults.removeAttribute('aria-busy');
      searchStatus.textContent = 'Escribí un tema o concepto para empezar.';
      return;
    }

    searchStatus.textContent = 'Buscando en temas y documentos…';
    searchResults.setAttribute('aria-busy', 'true');

    try {
      searchIndexRequest ??= fetch(`${base}search-index.json`).then((response) => {
        if (!response.ok) throw new Error('No se pudo cargar el índice de búsqueda.');
        return response.json();
      }).catch((error) => {
        searchIndexRequest = undefined;
        throw error;
      });
      const index = await searchIndexRequest;
      if (searchInput.value.trim() !== query) return;

      const matches = searchEntries(index, query);
      const visibleMatches = matches.slice(0, 12);
      searchResults.replaceChildren(...visibleMatches.map((entry) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const category = document.createElement('span');
        const title = document.createElement('span');
        const excerpt = document.createElement('span');

        link.href = entry.href;
        link.className = 'block h-full rounded-2xl border border-line p-4 transition hover:border-violet hover:bg-violet-soft/30 focus-visible:outline-2 focus-visible:outline-violet';
        category.className = 'block text-xs font-semibold uppercase tracking-wide text-violet';
        category.textContent = `${entry.topicTitle} · ${entry.category}`;
        title.className = 'mt-2 block font-semibold text-ink';
        title.textContent = entry.title;
        excerpt.className = 'mt-2 line-clamp-3 block text-sm leading-6 text-muted';
        excerpt.textContent = entry.excerpt;
        link.append(category, title, excerpt);
        item.append(link);
        return item;
      }));
      searchResults.hidden = visibleMatches.length === 0;
      searchResults.removeAttribute('aria-busy');

      if (!matches.length) {
        searchStatus.textContent = `No se encontraron resultados para «${query}».`;
      } else if (matches.length > visibleMatches.length) {
        searchStatus.textContent = `Se encontraron ${matches.length} resultados. Mostrando los primeros ${visibleMatches.length}.`;
      } else {
        searchStatus.textContent = matches.length === 1 ? 'Se encontró 1 resultado.' : `Se encontraron ${matches.length} resultados.`;
      }
    } catch {
      if (searchInput.value.trim() !== query) return;
      searchResults.removeAttribute('aria-busy');
      searchStatus.textContent = 'No se pudo cargar la búsqueda. Volvé a intentarlo.';
    }
  });
}