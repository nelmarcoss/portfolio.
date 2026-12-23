import {test} from 'node:test';
import assert from 'node:assert/strict';
import status from '../netlify/functions/status.mjs';

test('status only checks the fixed homepages, reuses results and distinguishes failures', async t => {
  const checked = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    checked.push(url);
    assert.equal(opts.method, 'HEAD');
    assert.equal(opts.redirect, 'manual');
    if (url.includes('atlas.')) throw new Error('test timeout');
    return new Response(null, {status:url.includes('tiny.') ? 503 : 200});
  });
  const request = new Request('https://nmclabs.dev/estado/?url=https://example.com');
  const response = await status(request);
  assert.match(await response.text(), /17 \/ 19/);
  await status(request);
  assert.equal(checked.length, 19);
  assert.ok(checked.includes('https://distrito.nmclabs.dev/'));
  assert.ok(checked.every(url => /^https:\/\/([a-z0-9]+\.)?nmclabs\.dev\/$/.test(url)));
  assert.equal((await status(new Request(request.url, {method:'POST'}))).status,405);
});
