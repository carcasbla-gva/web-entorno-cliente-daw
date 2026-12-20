import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const outputDirectory = fileURLToPath(new URL('../dist/', import.meta.url));
const sourceDirectory = fileURLToPath(new URL('../src/', import.meta.url));

function collectHtmlFiles(directory = outputDirectory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? collectHtmlFiles(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}

function collectAstroFiles(directory = sourceDirectory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? collectAstroFiles(path) : entry.name.endsWith('.astro') ? [path] : [];
  });
}

const pages = collectHtmlFiles();
const astroFiles = collectAstroFiles();

test('all generated pages use Spanish landmarks and have one primary heading', () => {
  assert.ok(pages.length > 0, 'the Astro build should generate HTML pages');

  for (const path of pages) {
    const html = readFileSync(path, 'utf8');
    const page = relative(outputDirectory, path);
    assert.match(html, /<html\b[^>]*\blang="es"/i, `${page} should declare its language`);
    for (const landmark of ['header', 'nav', 'main', 'footer']) {
      assert.match(html, new RegExp(`<${landmark}\\b`, 'i'), `${page} should contain a ${landmark} landmark`);
    }
    for (const [, attributes] of html.matchAll(/<nav\b([^>]*)>/gi)) {
      assert.match(attributes, /\baria-(?:label|labelledby)="[^"]+"/i, `${page} should label every navigation landmark`);
    }
    for (const [, attributes] of html.matchAll(/<section\b([^>]*)>/gi)) {
      assert.match(attributes, /\baria-(?:label|labelledby)="[^"]+"/i, `${page} should label every content section`);
    }
    const headingDepths = [...html.matchAll(/<h([1-6])\b/gi)].map(([, depth]) => Number(depth));
    assert.equal(headingDepths.filter((depth) => depth === 1).length, 1, `${page} should have exactly one h1`);
    for (let index = 1; index < headingDepths.length; index += 1) {
      assert.ok(headingDepths[index] <= headingDepths[index - 1] + 1, `${page} should not skip heading levels`);
    }
  }
});

test('all generated pages have unique descriptive SEO and social metadata', () => {
  const descriptions = [];
  const canonicalUrls = [];

  for (const path of pages) {
    const html = readFileSync(path, 'utf8');
    const page = relative(outputDirectory, path);
    const description = html.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]*)"/i)?.[1];
    assert.match(html, /<meta\b[^>]*\bname="description"/i, `${page} should have a description meta tag`);
    assert.ok(description?.length >= 45, `${page} should have a useful description`);
    assert.match(html, /<meta\b[^>]*\bproperty="og:title"/i, `${page} should have an Open Graph title`);
    assert.match(html, /<meta\b[^>]*\bproperty="og:description"/i, `${page} should have an Open Graph description`);
    assert.match(html, /<meta\b[^>]*\bname="twitter:card"/i, `${page} should declare a social card`);
    const canonicalUrl = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/i)?.[1];
    assert.ok(canonicalUrl, `${page} should have a canonical URL`);
    const canonical = new URL(canonicalUrl);
    assert.equal(canonical.origin, 'https://carcasbla-gva.github.io', `${page} should use the published site origin`);
    assert.ok(canonical.pathname.startsWith('/web-entorno-cliente-daw/'), `${page} should include the Pages base path`);
    canonicalUrls.push(canonical.href);
    descriptions.push(description);
  }

  assert.equal(new Set(descriptions).size, descriptions.length, 'each page should have a page-specific description');
  assert.equal(new Set(canonicalUrls).size, canonicalUrls.length, 'each page should have a unique canonical URL');
});

test('Astro source pages load client code only from organized script modules', () => {
  assert.ok(astroFiles.length > 0, 'the project should contain Astro pages');

  for (const path of astroFiles) {
    const source = readFileSync(path, 'utf8');
    const page = relative(sourceDirectory, path);

    for (const [, attributes, body] of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      assert.match(attributes, /\bsrc="[^"]*scripts\//, `${page} should reference a module in src/scripts`);
      assert.equal(body.trim(), '', `${page} should not contain a loose inline script`);
    }
  }
});

test('generated pages contain only Astro-bundled module scripts', () => {
  for (const path of pages) {
    const html = readFileSync(path, 'utf8');
    const page = relative(outputDirectory, path);

    for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      assert.ok(/\bsrc\s*=/.test(attributes) || /\btype="module"/.test(attributes), `${page} should use an Astro module bundle`);
    }
  }
});

test('source PDF embeds adapt to mobile and tablet viewports', () => {
  const documentPage = fileURLToPath(new URL('../src/pages/tema/[topic]/[section]/[document].astro', import.meta.url));
  const stylesheet = fileURLToPath(new URL('../src/styles.css', import.meta.url));
  const source = readFileSync(documentPage, 'utf8');
  const styles = readFileSync(stylesheet, 'utf8');

  assert.match(source, /class="[^"]*\bsource-pdf-frame\b/);
  assert.match(source, /class="[^"]*\bsource-pdf-open-link\b/);
  assert.match(styles, /\.source-pdf-frame\s*\{[^}]*width:\s*100%/s);
  assert.match(styles, /@media\s*\(max-width:\s*39\.999rem\)[\s\S]*?\.source-pdf-frame\s*\{[^}]*height:\s*min\(/);
  assert.match(styles, /@media\s*\(min-width:\s*40rem\)\s*and\s*\(max-width:\s*63\.999rem\)[\s\S]*?\.source-pdf-frame\s*\{[^}]*height:\s*min\(/);
});