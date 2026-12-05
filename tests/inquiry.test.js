import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inquiryWhatsAppUrl, submitInquiry } from '../src/utils/inquiryService.js';

// This sentinel is only used with intercepted fetch calls. It is not a Web3Forms key.
const mockToken = 'test-only-intercepted-value';
const inquiry = {
  name: '  Synthetic QA  ',
  phone: '+91 8511657132',
  email: 'qa@example.invalid',
  city: 'Jamnagar',
  brand: 'Aquahevan',
  product: 'Example Shower',
  inquiryType: 'General Inquiry',
  message: 'Synthetic submission intercepted by test.',
};

test('sends the Web3Forms JSON contract and normalizes both Indian mobile formats', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  for (const phone of ['+918511657132', '8511657132', '+91 85116-57132', '08511657132']) {
    assert.deepEqual(await submitInquiry({ ...inquiry, phone }, false, mockToken), { success: true });
  }
  assert.equal(fetch.mock.calls.length, 4);
  for (const { arguments: [url, options] } of fetch.mock.calls) {
    assert.equal(url, 'https://api.web3forms.com/submit');
    assert.equal(options.method, 'POST');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'manual');
    assert.deepEqual(options.headers, { Accept: 'application/json', 'Content-Type': 'application/json' });
    assert.deepEqual(JSON.parse(options.body), {
      ...inquiry,
      name: 'Synthetic QA',
      phone: '+918511657132',
      access_key: mockToken,
      subject: 'New Factory Inquiry - Aquahevan Website',
      from_name: 'Aquahevan Enterprise Website',
    });
  }
});

test('supports international numbers and omits blank optional fields', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  const result = await submitInquiry({ name: inquiry.name, phone: '+1 (202) 555-0147', email: ' ', city: '' }, false, mockToken);
  assert.deepEqual(result, { success: true });
  const body = JSON.parse(fetch.mock.calls[0].arguments[1].body);
  assert.equal(body.phone, '+12025550147');
  assert.equal(Object.hasOwn(body, 'email'), false);
  assert.equal(Object.hasOwn(body, 'city'), false);
});

test('rejects invalid details, a checked honeypot, and missing configuration without a request', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected request'); });
  for (const [data, botcheck, token, code] of [
    [{ ...inquiry, name: ' ' }, false, mockToken, 'name'],
    [{ ...inquiry, phone: 'letters' }, false, mockToken, 'phone'],
    [{ ...inquiry, phone: '+91851165713' }, false, mockToken, 'phone'],
    [{ ...inquiry, phone: '1111111111' }, false, mockToken, 'phone'],
    [inquiry, true, mockToken, 'invalid'],
    [inquiry, false, '', 'configuration'],
  ]) {
    const result = await submitInquiry(data, botcheck, token);
    assert.equal(result.success, false);
    assert.equal(result.code, code);
    assert.ok(result.message);
  }
  assert.equal(fetch.mock.calls.length, 0);
});

test('prevents overlapping requests and unlocks after failure', async (t) => {
  let respond;
  const fetch = t.mock.method(globalThis, 'fetch', () => new Promise((resolve) => { respond = resolve; }));
  const first = submitInquiry(inquiry, false, mockToken);
  const duplicate = await submitInquiry(inquiry, false, mockToken);
  assert.equal(duplicate.code, 'busy');
  assert.equal(fetch.mock.calls.length, 1);
  respond(Response.json({ success: false }, { status: 400 }));
  assert.equal((await first).code, 'rejected');

  const retry = submitInquiry(inquiry, false, mockToken);
  assert.equal(fetch.mock.calls.length, 2);
  respond(Response.json({ success: true }));
  assert.deepEqual(await retry, { success: true });
});

test('requires a positive API response and distinguishes provider and network errors', async (t) => {
  const cases = [
    ['rejected', () => Response.json({ success: false })],
    ['rejected', () => Response.json({ success: 'true' })],
    ['rejected', () => Response.json({ success: true }, { status: 400 })],
    ['configuration', () => Response.json({ success: false, body: { message: 'Invalid access key' } }, { status: 400 })],
    ['verification', () => Response.json({ success: false, message: 'Spam detected' })],
    ['verification', () => new Response('<html>Denied</html>', { status: 403 })],
    ['rateLimit', () => new Response(null, { status: 429 })],
    ['unavailable', () => Response.json({ success: true }, { status: 503 })],
    ['unavailable', () => Response.redirect('https://web3forms.com/')],
    ['unavailable', () => new Response('<html>Unavailable</html>')],
    ['timeout', () => { throw new DOMException('Timed out', 'TimeoutError'); }],
    ['network', () => { throw new TypeError('Failed to fetch'); }],
  ];
  let response;
  const fetch = t.mock.method(globalThis, 'fetch', async () => response());
  for (const [code, outcome] of cases) {
    response = outcome;
    const result = await submitInquiry(inquiry, false, mockToken);
    assert.equal(result.success, false, code);
    assert.equal(result.code, code);
    assert.ok(result.message);
  }
  assert.equal(fetch.mock.calls.length, cases.length);
});

test('prefills a WhatsApp inquiry with the entered details on the official number', () => {
  const url = new URL(inquiryWhatsAppUrl({ ...inquiry, phone: '8511657132' }));
  assert.equal(url.origin + url.pathname, 'https://wa.me/918511657132');
  const message = url.searchParams.get('text');
  for (const detail of ['Synthetic QA', '+918511657132', inquiry.email, inquiry.city, inquiry.product, inquiry.message]) {
    assert.ok(message.includes(detail), detail);
  }
});

test('carries optional B2B fields and product identifiers through email and WhatsApp', async (t) => {
  const extras = {
    company: 'Synthetic Studio',
    country: 'United Kingdom',
    businessType: 'Architect or interior designer',
    category: 'Door Handles',
    quantity: '24',
    model: '9015',
    productId: 'masterpiece-mortise-door-handle-9015',
  };
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  const data = { ...inquiry, ...extras, phone: '0044 20 7946 0958' };
  assert.deepEqual(await submitInquiry(data, false, mockToken), { success: true });
  const body = JSON.parse(fetch.mock.calls[0].arguments[1].body);
  const message = new URL(inquiryWhatsAppUrl(data)).searchParams.get('text');
  for (const [key, value] of Object.entries(extras)) {
    assert.equal(body[key], value);
    assert.ok(message.includes(value), key);
  }
  assert.equal(body.phone, '+442079460958');
  assert.equal((await submitInquiry({ ...data, quantity: '1.5' }, false, mockToken)).code, 'quantity');
  assert.equal((await submitInquiry({ ...data, email: 'not-an-email' }, false, mockToken)).code, 'email');
  assert.equal(fetch.mock.calls.length, 1);
});
