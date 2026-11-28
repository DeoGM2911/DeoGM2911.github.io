import { mkdir, copyFile, rm } from 'node:fs/promises';

await rm(new URL('../dist/', import.meta.url), { recursive: true, force: true });
await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
for (const file of ['index.html', 'styles.css', 'favicon.svg']) {
  await copyFile(new URL(`../${file}`, import.meta.url), new URL(`../dist/${file}`, import.meta.url));
}
await mkdir(new URL('../dist/projects/', import.meta.url), { recursive: true });
for (const file of ['image-editing.html', 'veriact.html', 'ldaseg.html']) {
  await copyFile(new URL(`../projects/${file}`, import.meta.url), new URL(`../dist/projects/${file}`, import.meta.url));
}
await mkdir(new URL('../dist/assets/', import.meta.url), { recursive: true });
for (const file of ['bio.jpg', 'veriact-overview.png', 'ldaseg-overview.png']) {
  await copyFile(new URL(`../assets/${file}`, import.meta.url), new URL(`../dist/assets/${file}`, import.meta.url));
}
console.log('Built static site in dist/');
