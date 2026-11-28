import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const pages = ['index.html', 'projects/research-assistant.html', 'projects/independent-study.html'];
const root = path.resolve('dist');

for (const page of pages) {
  const source = await readFile(path.join(root, page), 'utf8');
  const links = [...source.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]);
  for (const href of links) {
    if (/^(mailto:|https?:)/.test(href)) continue;
    const [relativeFile, fragment] = href.split('#');
    const target = path.resolve(root, path.dirname(page), relativeFile || path.basename(page));
    if (!target.startsWith(root + path.sep)) throw new Error(`Link escapes site: ${page} → ${href}`);
    await stat(target);
    if (fragment) {
      const targetSource = await readFile(target, 'utf8');
      if (!targetSource.includes(`id="${fragment}"`)) throw new Error(`Missing anchor: ${page} → ${href}`);
    }
  }
}

console.log('All internal links and anchors resolve.');
