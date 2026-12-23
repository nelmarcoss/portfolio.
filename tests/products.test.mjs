import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import dictionary from "../interface-en.mjs";

const source = path => new URL("../" + path, import.meta.url);

test("las fichas conservan marca, traducción, navegación y contacto sin JavaScript", async t => {
  const cwd = await mkdtemp(join(tmpdir(), "portfolio-sheets-"));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  execFileSync(process.execPath, [fileURLToPath(source("products.mjs"))], { cwd });
  const folder = join(cwd, "dist", "proyectos");
  const home = await readFile(source("index.html"), "utf8");
  const names = await readdir(folder);
  assert.equal(names.length, 10);
  const demos = new Set(["agenda", "amano", "apunto", "estancia", "platto", "puntual", "tramo"]);
  for (const name of names) {
    const page = await readFile(join(folder, name, "index.html"), "utf8");
    const title = page.match(/<title>(.+?)<\/title>/)[1];
    const label = ({ agenda: "Agenda", distrito: "Distrito" })[name] ?? name;
    if (name === "distrito") {
      assert.ok(page.includes('href="https://distrito.nmclabs.dev/" target="_blank" rel="noopener noreferrer">Jugar</a>'));
      assert.ok(page.includes('data-product="Distrito"'));
      assert.ok(page.includes('/proyectos/marcas/distrito.svg'));
      for (const mode of ["light", "dark"]) assert.ok(page.includes('/proyectos/distrito-brand-' + mode + '.webp'));
      const blocks = page.split('<section class="request-box"')[0];
      const details = [...blocks.matchAll(/<(?:strong|h1|p)>([^<]+)<\//g)].map(match => match[1]);
      details.push(page.match(/<div class="product-update"><strong>.+?<\/strong>(.+?)<\/div>/)[1]);
      for (const text of details) assert.ok(dictionary[text], text);
    }
    assert.ok(dictionary[title]?.startsWith(label + " · "), title);
    assert.match(page, /<a [^>]*class="sheet-brand"[^>]*translate="no"/);
    assert.ok(page.includes(`href="/#${name}-titulo"`), name);
    const card = home.split(`aria-labelledby="${name}-titulo">`)[1]?.split("</article>")[0];
    assert.ok(card, name);
    assert.ok(card.includes(`href="/proyectos/${name}/"`), name);
    const action = card.match(/class="project-action" href="([^"]+)"/)[1];
    assert.equal(action, page.match(/class="button" href="([^"]+)"/)[1], name);
    assert.equal(new URL(action).pathname.startsWith("/demo"), demos.has(name), name);
    assert.match(page, /<a href="mailto:info@nmclabs.dev">info@nmclabs.dev<\/a>/);
    assert.match(page, /<form [^>]*hidden>/);
    assert.match(page, /<p id="request-instructions" hidden>/);
  }
});

test("el correo conserva la opción elegida y el texto como cuerpo, sin enviar un formulario", async () => {
  let submit;
  const form = {
    hidden: true,
    dataset: { product: "Agenda" },
    elements: {
      scope: { selectedOptions: [{ textContent: "Adaptar a mi marca" }] },
      brief: { value: "  Diseño & soporte\nC++ #1? &cc=ejemplo  " }
    },
    addEventListener(type, handler) {
      assert.equal(type, "submit");
      assert.ok(this.hidden);
      submit = handler;
    }
  };
  const instructions = { hidden: true };
  const document = {
    querySelector: () => form,
    getElementById: () => instructions
  };
  const location = {};
  runInNewContext(await readFile(source("brief.js"), "utf8"), { document, location });
  assert.equal(form.hidden, false);
  assert.equal(instructions.hidden, false);
  assert.equal(location.href, undefined);

  const event = new Event("submit", { cancelable: true });
  submit(event);
  assert.ok(event.defaultPrevented);
  const mail = new URL(location.href);
  assert.equal(mail.protocol, "mailto:");
  assert.equal(mail.pathname, "info@nmclabs.dev");
  assert.deepEqual([...mail.searchParams], [
    ["subject", "Agenda · Adaptar a mi marca"],
    ["body", "Adaptar a mi marca\r\n\r\nDiseño & soporte\r\nC++ #1? &cc=ejemplo"]
  ]);
});
