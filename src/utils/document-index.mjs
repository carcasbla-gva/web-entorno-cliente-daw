import { marked } from 'marked';

const namedEntities = { amp: '&', apos: "'", gt: '>', lt: '<', nbsp: ' ', quot: '"' };

function decodeHtmlEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === '#') {
      const codePoint = code[1].toLowerCase() === 'x'
        ? Number.parseInt(code.slice(2), 16)
        : Number.parseInt(code.slice(1), 10);
      return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
    }
    return namedEntities[code.toLowerCase()] ?? entity;
  });
}

function slugifyHeading(value) {
  return value.normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'seccion';
}

export function renderDocumentContent(markdown) {
  const renderer = new marked.Renderer();
  const renderHeading = renderer.heading.bind(renderer);
  const headingCounts = new Map();
  const headings = [];
  let documentTitle;
  let firstHeadingDepth;
  let lastHeadingDepth = 1;

  renderer.heading = (token) => {
    firstHeadingDepth ??= token.depth;
    const headingDepth = Math.min(token.depth - firstHeadingDepth + 2, lastHeadingDepth + 1, 6);
    lastHeadingDepth = headingDepth;
    const rendered = renderHeading({ ...token, depth: headingDepth });
    const innerHtml = rendered.match(/^<h\d[^>]*>([\s\S]*?)<\/h\d>\s*$/)?.[1] ?? token.text;
    const text = decodeHtmlEntities(innerHtml.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
    const baseId = slugifyHeading(text);
    const count = (headingCounts.get(baseId) ?? 0) + 1;
    const id = count === 1 ? baseId : `${baseId}-${count}`;
    headingCounts.set(baseId, count);

    if (token.depth === 1 && !documentTitle) documentTitle = { depth: token.depth, text, id };
    else if (token.depth > 1) headings.push({ depth: token.depth, text, id });
    return rendered.replace(/^(<h\d)\b/, `$1 id="${id}"`);
  };

  return { html: marked.parse(markdown, { renderer }), headings: headings.length ? headings : documentTitle ? [documentTitle] : [] };
}