import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const pages = ['index.html', 'projects/image-editing.html', 'projects/veriact.html', 'projects/ldaseg.html'];
const root = path.resolve('dist');

for (const page of pages) {
  const source = await readFile(path.join(root, page), 'utf8');
  const links = [...source.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const href of links) {
    if (/^(mailto:|https?:)/.test(href)) continue;
    const [fileWithQuery, fragment] = href.split('#');
    const relativeFile = fileWithQuery.split('?')[0];
    const target = path.resolve(root, path.dirname(page), relativeFile || path.basename(page));
    if (!target.startsWith(root + path.sep)) throw new Error(`Link escapes site: ${page} → ${href}`);
    await stat(target);
    if (fragment) {
      const targetSource = await readFile(target, 'utf8');
      if (!targetSource.includes(`id="${fragment}"`)) throw new Error(`Missing anchor: ${page} → ${href}`);
    }
  }
}

console.log('All internal links, assets, and anchors resolve.');
