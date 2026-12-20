export function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es')
    .replace(/\s+/g, ' ')
    .trim();
}

export function createSearchIndex(topics, lessons, baseUrl = '/') {
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const topicsBySourceId = new Map(topics.map((topic) => [topic.sourceTopic, topic]));
  const topicEntries = topics.map((topic) => ({
    id: `topic-${topic.id}`,
    type: 'topic',
    title: `Tema ${String(topic.id).padStart(2, '0')} · ${topic.title}`,
    topicTitle: topic.title,
    category: 'Tema',
    excerpt: topic.presentation || topic.description,
    href: `${base}tema/${topic.id}/`,
    searchText: normalizeSearchText([topic.title, topic.description, topic.presentation].join(' ')),
  }));
  const lessonEntries = lessons
    .filter((entry) => entry.data.source)
    .flatMap((entry) => {
      const { data } = entry;
      const topic = topicsBySourceId.get(data.topic);
      if (!topic) return [];
      const section = data.type === 'theory' ? 'teoria' : 'practica';
      const summary = data.summary?.join(' ') || data.description;

      return [{
        topicOrder: topic.id,
        sectionOrder: data.type === 'theory' ? 0 : 1,
        documentOrder: data.order,
        id: entry.id,
        type: 'document',
        title: data.title,
        topicTitle: topic.title,
        category: data.type === 'theory' ? 'Teoría' : 'Práctica',
        excerpt: summary,
        href: `${base}tema/${topic.id}/${section}/${entry.id}/`,
        searchText: normalizeSearchText([
          topic.title,
          topic.description,
          topic.presentation,
          data.title,
          data.description,
          ...(data.summary ?? []),
          data.source,
          ...(data.sources ?? []),
          data.content,
        ].join(' ')),
      }];
    })
    .toSorted((left, right) => left.topicOrder - right.topicOrder
      || left.sectionOrder - right.sectionOrder
      || left.documentOrder - right.documentOrder)
    .map(({ topicOrder, sectionOrder, documentOrder, ...entry }) => entry);

  return [...topicEntries, ...lessonEntries];
}

export function searchEntries(index, query) {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean);
  if (!terms.length) return [];

  return index.filter((entry) => terms.every((term) => entry.searchText.includes(term)));
}