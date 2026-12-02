import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inquiryWhatsAppUrl, submitInquiry } from '../src/utils/inquiryService.js';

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

test('sends one form-encoded AJAX request per attempt and normalizes Indian mobile numbers', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }));
  for (const phone of ['+918511657132', '8511657132', '+91 85116-57132', '08511657132']) {
    assert.deepEqual(await submitInquiry({ ...inquiry, phone }), { success: true });
  }
  assert.equal(fetch.mock.calls.length, 4);
  for (const { arguments: [url, options] } of fetch.mock.calls) {
    assert.equal(url, 'https://formsubmit.co/ajax/aquahevanenterprise@gmail.com');
    assert.equal(options.method, 'POST');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'manual');
    assert.deepEqual(options.headers, { Accept: 'application/json' });
    assert.ok(options.body instanceof URLSearchParams);
    assert.deepEqual(Object.fromEntries(options.body), {
      ...inquiry,
      name: 'Synthetic QA',
      phone: '+918511657132',
      _subject: 'New Factory Inquiry - Aquahevan Website',
      _template: 'table',
      _captcha: 'false',
      _honey: '',
    });
  }
});

test('also accepts an international number with an explicit country code', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  assert.deepEqual(await submitInquiry({ ...inquiry, phone: '+1 (202) 555-0147' }), { success: true });
  assert.equal(fetch.mock.calls[0].arguments[1].body.get('phone'), '+12025550147');
});

test('omits blank optional fields from the provider request', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  const result = await submitInquiry({ name: inquiry.name, phone: inquiry.phone, email: ' ', city: '' });
  assert.deepEqual(result, { success: true });
  const body = fetch.mock.calls[0].arguments[1].body;
  assert.equal(body.has('email'), false);
  assert.equal(body.has('city'), false);
});

test('rejects invalid details and honeypot input before any request', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected request'); });
  for (const [data, honeypot, code] of [
    [{ ...inquiry, name: ' ' }, '', 'name'],
    [{ ...inquiry, phone: 'letters' }, '', 'phone'],
    [{ ...inquiry, phone: '+91851165713' }, '', 'phone'],
    [{ ...inquiry, phone: '123' }, '', 'phone'],
    [{ ...inquiry, phone: '1111111111' }, '', 'phone'],
    [inquiry, 'filled', 'invalid'],
  ]) {
    const result = await submitInquiry(data, honeypot);
    assert.equal(result.success, false);
    assert.equal(result.code, code);
    assert.ok(result.message);
  }
  assert.equal(fetch.mock.calls.length, 0);
});

test('distinguishes provider, verification, activation, HTTP, and network failures', async (t) => {
  const cases = [
    ['rejected', () => Response.json({ success: false })],
    ['rejected', () => Response.json({ success: 'false' })],
    ['rejected', () => Response.json({ success: true }, { status: 422 })],
    ['activation', () => Response.json({ success: true, message: 'Check your activation email' })],
    ['activation', () => Response.json({ success: false, message: 'Please activate the form' }, { status: 403 })],
    ['verification', () => Response.json({ success: false, error: { code: 'captcha_required' } })],
    ['verification', () => Response.redirect('https://formsubmit.co/')],
    ['verification', () => new Response('<html>Denied</html>', { status: 403 })],
    ['rateLimit', () => Response.json({ success: false, message: 'Too many requests' })],
    ['rateLimit', () => new Response(null, { status: 429 })],
    ['unavailable', () => Response.json({ success: true }, { status: 503 })],
    ['unavailable', () => new Response('<html>Unavailable</html>')],
    ['timeout', () => { throw new DOMException('Timed out', 'TimeoutError'); }],
    ['network', () => { throw new TypeError('Failed to fetch'); }],
  ];
  let response;
  const fetch = t.mock.method(globalThis, 'fetch', async () => response());
  for (const [code, outcome] of cases) {
    response = outcome;
    const result = await submitInquiry(inquiry);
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
