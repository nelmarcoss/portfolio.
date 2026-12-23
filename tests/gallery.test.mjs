import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import dictionary from '../interface-en.mjs';

const root = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
const values = (source, pattern) => [...source.matchAll(pattern)].map(match => match[1]);

test('cada filtro tiene proyectos y el contador inicial incluye toda la galería', () => {
  const groups = values(html, /data-group="([^"]+)"/g);
  const filters = values(html, /data-filter="([^"]+)"/g);
  assert.deepEqual(new Set(filters), new Set(['all', ...groups]));
  assert.equal(Number(html.match(/<sup[^>]*>(\d+)<\/sup>/)[1]), groups.length);
  assert.equal(groups.length, 14);
});

test('la galería conserva las anclas, portadas y enlaces accesibles de cada proyecto', async () => {
  const ids = values(html, /\bid="([^"]+)"/g);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of values(html, /href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);

  const names = new Set();
  for (const card of html.matchAll(/<article class="project"[^>]+aria-labelledby="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
    const [, id, content] = card;
    assert.ok(content.includes('id="' + id + '"'), id);
    const label = content.match(/class="cover"[^>]*aria-label="([^"]+)"/)[1];
    assert.ok(dictionary[label], label);
    assert.ok(!names.has(label), label);
    names.add(label);
    for (const file of values(content, /(?:src|srcset)="([^"?]+)(?:\?[^"]*)?"/g)) {
      await access(new URL(file, root));
    }
  }
  assert.equal(names.size, 14);
});
