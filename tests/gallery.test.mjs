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
  assert.equal(groups.length, 15);
});

test('cada tarjeta da acceso directo a la demo o a la web actual sin depender de JavaScript', () => {
  const cards = values(html, /<article class="project"[^>]*>([\s\S]*?)<\/article>/g);
  assert.equal(cards.length, 15);
  for (const card of cards) {
    const site = card.match(/class="cover"\s+href="([^"]+)"/)[1];
    const links = [...card.matchAll(/<a class="project-action" href="([^"]+)" target="_blank" rel="noopener noreferrer">\s*([^<]+)/g)];
    assert.equal(links.length, 1, site);
    const [, href, label] = links[0];
    const demo = href !== site;
    if (demo) assert.ok(href.startsWith(site + 'demo'), href);
    assert.equal(label.trim(), site === 'https://distrito.nmclabs.dev/' ? 'Jugar' : demo ? 'Probar la demo' : 'Visitar web', site);
    assert.ok(dictionary[label.trim()], label);
    assert.doesNotMatch(card, /Ver ficha/);
    for (const path of values(card, /<a href="(\/?proyectos\/[^"]+)"/g)) {
      assert.ok(card.match(/<h3[^>]*>[\s\S]*?<\/h3>/)[0].includes(path), path);
    }
  }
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
  assert.equal(names.size, 15);
});

test('Distrito se puede filtrar, abrir y jugar desde la galería en ambos idiomas', () => {
  const section = html.split('<div class="gallery">')[1].split('</section>\n      <section class="about')[0];
  const cards = values(section, /<article class="project"[^>]+aria-labelledby="([^"]+)"/g);
  assert.equal(cards.length, 15);
  assert.deepEqual(cards.slice(0, 3), ['platto-titulo', 'distrito-titulo', 'agenda-titulo']);
  assert.deepEqual(values(section, /<h3 class="gallery-heading">([^<]+)/g), ['Destacados', 'Aplicaciones', 'Herramientas', 'Rediseños']);
  assert.doesNotMatch(html, /Volver arriba/);
  const card = section.match(/<article class="project" data-group="games" aria-labelledby="distrito-titulo">([\s\S]*?)<\/article>/)[1];
  assert.ok(html.includes('data-filter="games" aria-pressed="false">Juegos</button>'));
  assert.equal(dictionary.Juegos, 'Games');
  assert.equal(dictionary.Jugar, 'Play');
  assert.equal(values(card, /href="(https:\/\/distrito\.nmclabs\.dev\/)"/g).length, 2);
  assert.ok(card.includes('href="/proyectos/distrito/"'));
  assert.match(card, /La ciudad se construye sola/);
  assert.doesNotMatch(card, /observ[ae] o constru|construye tu ciudad/i);
  for (const text of [...values(card, /<p>([\s\S]*?)<\/p>/g), ...values(card, /(?:alt|aria-label)="([^"]+)"/g)]) {
    const key = text.trim().replace(/\s+/g,' ');
    assert.ok(dictionary[key], key);
  }
  assert.ok(JSON.parse(html.match(/<script id="site-schema"[^>]+>(.*?)<\/script>/)[1])['@graph'].some(item => item.description?.includes('Distrito')));
});
