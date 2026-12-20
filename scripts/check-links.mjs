import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const issues = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(file);
      continue;
    }
    if (!file.endsWith('.html')) continue;

    const html = fs.readFileSync(file, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (!url.startsWith('/') || url.startsWith('//') || url.startsWith('http')
        || url.startsWith('#') || url.startsWith('mailto:') || url.startsWith('data:')) continue;

      const route = url.split(/[?#]/)[0].replace(/^\/web-entorno-cliente-daw\/?/, '');
      if (!route) continue;

      let decodedRoute;
      try {
        decodedRoute = decodeURIComponent(route).replace(/^\/+/, '');
      } catch {
        issues.push(`${file}: invalid encoded route ${url}`);
        continue;
      }

      const target = path.join(root, decodedRoute);
      if (!fs.existsSync(target) && !fs.existsSync(`${target}.html`)
        && !fs.existsSync(path.join(target, 'index.html'))) issues.push(`${file}: ${url}`);
    }
  }
}

walk(root);
if (issues.length) {
  console.error('Unresolved local routes:', issues.join('\n'));
  process.exit(1);
}
console.log('Local route targets exist.');
