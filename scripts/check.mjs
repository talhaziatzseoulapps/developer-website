import { readdir, readFile, access } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
const root = resolve('public');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? walk(join(directory, entry.name)) : join(directory, entry.name)))).flat();
}
const files = await walk(root);
const htmlFiles = files.filter(file => file.endsWith('.html'));
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: exactly one h1 required`);
  assert.ok(html.includes('name="description"'), `${file}: description missing`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${file}: duplicate ids`);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (/^(https?:|mailto:)/.test(value)) continue;
    const [path, fragment] = value.split('#');
    const target = path ? join(root, path.endsWith('/') ? `${path}index.html` : path) : file;
    await access(target);
    if (fragment) {
      const content = await readFile(target, 'utf8');
      assert.ok(content.includes(`id="${fragment}"`), `${file}: broken fragment ${value}`);
    }
  }
}
console.log(`Checked ${htmlFiles.length} pages: local links, assets, anchors, metadata and headings valid.`);
