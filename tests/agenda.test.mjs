import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import dictionary from '../interface-en.mjs';

const read = file => readFile(new URL('../' + file, import.meta.url), 'utf8');

test('la tarjeta de Agenda y su ficha apuntan a la demo y conservan la navegación de vuelta', async () => {
  const page = await read('index.html');
  const card = page.match(/<article [^>]+aria-labelledby="agenda-titulo"[\s\S]*?<\/article>/)?.[0];
  assert.ok(card);
  assert.match(card, /href="\/proyectos\/agenda\/"/);
  assert.doesNotMatch(card, /beta|invitación/i);
  // Generate only the product sheets in a disposable directory.
  const { mkdtemp, rm } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { fileURLToPath } = await import('node:url');
  const cwd = await mkdtemp(tmpdir() + '/portfolio-products-');
  try {
    execFileSync(process.execPath, [fileURLToPath(new URL('../products.mjs', import.meta.url))], { cwd });
    const sheet = await readFile(cwd + '/dist/proyectos/agenda/index.html', 'utf8');
    assert.match(sheet, /href="\/#agenda-titulo"/);
    assert.ok(dictionary[sheet.match(/<h1>(.*?)<\/h1>/)[1]]);
    for (const html of [card, sheet]) {
      assert.match(html, /href="https:\/\/agenda\.nmclabs\.dev\/demo"/);
      assert.match(html, /agenda-brand-dark\.webp/);
      assert.match(html, /agenda-brand-light\.webp/);
      assert.doesNotMatch(html, /agenda\.nmclabs\.dev\/app/);
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
test('la política de contenido permite los datos estructurados de la portada', async () => {
  const page = await read('index.html');
  const schema = page.match(/<script id="site-schema"[^>]+>(.*?)<\/script>/)[1];
  assert.ok(JSON.parse(schema)['@graph'].some(item => item.description?.includes('Agenda')));
  const hash = createHash('sha256').update(schema).digest('base64');
  assert.ok((await read('netlify.toml')).includes("'sha256-" + hash + "'"));
});
