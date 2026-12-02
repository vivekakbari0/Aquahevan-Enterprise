import assert from 'node:assert/strict';
import { test } from 'node:test';
import { submitInquiry } from '../src/utils/inquiryService.js';

const inquiry = {
  name: '  Synthetic QA  ',
  phone: '+91 9000000000',
  email: 'qa@example.invalid',
  city: 'Jamnagar',
  brand: 'Aquahevan',
  product: 'Example Shower',
  inquiryType: 'General Inquiry',
  message: 'Synthetic submission intercepted by test.',
};

test('sends only a FormSubmit AJAX request to the official inbox', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }));
  assert.deepEqual(await submitInquiry(inquiry), { success: true });
  assert.equal(fetch.mock.calls.length, 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'https://formsubmit.co/ajax/aquahevanenterprise@gmail.com');
  assert.equal(options.method, 'POST');
  assert.equal(options.headers.Accept, 'application/json');
  assert.deepEqual(JSON.parse(options.body), {
    ...inquiry,
    name: 'Synthetic QA',
    _subject: 'New Factory Inquiry - Aquahevan Website',
    _template: 'table',
    _honey: '',
  });
});

test('rejects incomplete fields and honeypot input before any request', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected request'); });
  for (const [data, honeypot] of [
    [{ ...inquiry, name: ' ' }, ''],
    [{ ...inquiry, phone: 'letters' }, ''],
    [{ ...inquiry, phone: '123' }, ''],
    [inquiry, 'filled'],
  ]) {
    assert.deepEqual(await submitInquiry(data, honeypot), { success: false });
  }
  assert.equal(fetch.mock.calls.length, 0);
});

test('reports provider failure or pending activation without false confirmation', async (t) => {
  const outcomes = [
    () => Response.json({ success: false }),
    () => Response.json({ success: 'false' }),
    () => Response.json({ success: true, message: 'Check your activation email' }),
    () => Response.json({ success: true }, { status: 503 }),
    () => new Response('<html>'),
    () => { throw new Error('Offline'); },
  ];
  const fetch = t.mock.method(globalThis, 'fetch', async () => outcomes.shift()());
  for (let index = 0; index < 6; index += 1) {
    assert.deepEqual(await submitInquiry(inquiry), { success: false });
  }
  assert.equal(fetch.mock.calls.length, 6);
});
