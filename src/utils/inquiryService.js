import { companyInfo, whatsappLink } from '../data/companyData.js';

const errors = {
  name: 'Enter your name before sending the inquiry.',
  phone: 'Enter a valid mobile number. For an Indian mobile, use 10 digits or add +91.',
  invalid: 'Check the details you entered and try again.',
  activation: 'Email inquiries are temporarily unavailable. You can send your details on WhatsApp.',
  verification: 'The email service could not verify this request. You can send your details on WhatsApp.',
  rateLimit: 'The email service is receiving too many requests. Please wait a moment or use WhatsApp.',
  rejected: 'The email service did not accept your inquiry. You can send your details on WhatsApp.',
  unavailable: 'We could not confirm email submission. Your details are still here, so you can send them on WhatsApp.',
  timeout: 'Email submission timed out before we could confirm it. You can send your details on WhatsApp.',
  network: 'We could not reach the email service. Check your connection or send your details on WhatsApp.',
};

function failure(code) {
  return { success: false, code, message: errors[code] };
}

function normalizePhone(value = '') {
  const number = value.trim().replace(/[\s().-]/g, '');
  const indian = number.match(/^(?:\+91|91|0)?([6-9][0-9]{9})$/);
  if (indian) return '+91' + indian[1];
  if (number.startsWith('+91') || /^(?:0\d{10}|91\d{10}|\d{10})$/.test(number)) return '';
  return /^\+?[1-9]\d{6,14}$/.test(number) ? number : '';
}

export function inquiryWhatsAppUrl(formData) {
  const details = [
    ['Name', formData.name],
    ['Phone', normalizePhone(formData.phone) || formData.phone],
    ['Email', formData.email],
    ['City', formData.city],
    ['Brand', formData.brand],
    ['Product', formData.product],
    ['Inquiry type', formData.inquiryType],
    ['Message', formData.message],
  ].flatMap(([label, value]) => value?.trim() ? [`${label}: ${value.trim()}`] : []);
  return whatsappLink(['Hello Aquahevan Enterprise, I have an inquiry from your website.', ...details].join('\n'));
}

export async function submitInquiry(formData, honeypot = '') {
  const name = formData.name?.trim();
  if (honeypot) return failure('invalid');
  if (!name) return failure('name');

  const phone = normalizePhone(formData.phone);
  if (!phone) return failure('phone');

  // Match the provider's form-encoded AJAX example. This content type does not
  // require a browser preflight. The inline form uses the honeypot for spam checks.
  const body = new URLSearchParams({
    _subject: 'New Factory Inquiry - Aquahevan Website',
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    name,
    phone,
  });
  for (const field of ['email', 'city', 'brand', 'product', 'inquiryType', 'message']) {
    const value = formData[field]?.trim();
    if (value) body.set(field, value);
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${companyInfo.email}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      credentials: 'omit',
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });

    if (response.status === 429) return failure('rateLimit');
    if (response.status >= 500) return failure('unavailable');
    if (response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) {
      return failure('verification');
    }

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      if (response.status === 403) return failure('verification');
      return failure('unavailable');
    }
    const providerMessage = [data?.message, data?.error?.message, data?.error?.code, data?.error]
      .filter((value) => typeof value === 'string').join(' ');

    if (/activation[ _-]?(?:email|pending|required)|not[ _-]activated|activate (?:your |the )?form|confirm your email|check your email to confirm/i.test(providerMessage)) {
      return failure('activation');
    }
    if (/captcha|verification[ _-]required|security check/i.test(providerMessage) || response.status === 403) {
      return failure('verification');
    }
    if (/too many requests|rate[ _-]limit/i.test(providerMessage)) return failure('rateLimit');

    if (response.ok && (data?.success === true || data?.success === 'true')) {
      return { success: true };
    }
    return failure('rejected');
  } catch (error) {
    return failure(error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 'timeout' : 'network');
  }
}
