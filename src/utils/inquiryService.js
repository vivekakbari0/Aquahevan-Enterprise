import { whatsappLink } from '../data/companyData.js';

const errors = {
  name: 'Enter your name before sending the inquiry.',
  phone: 'Enter a valid mobile number. For an Indian mobile, use 10 digits or add +91.',
  email: 'Enter a valid email address or leave that field blank.',
  quantity: 'Enter a whole order quantity greater than zero or leave it blank.',
  invalid: 'Check the details you entered and try again.',
  configuration: 'Email inquiries are temporarily unavailable. You can send your details on WhatsApp.',
  busy: 'An inquiry is already sending. Please wait for it to finish.',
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
  const number = value.trim().replace(/[\s().-]/g, '').replace(/^00/, '+');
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
    ['Company', formData.company],
    ['Country', formData.country],
    ['Business type', formData.businessType],
    ['Category', formData.category],
    ['Model', formData.model],
    ['Product ID', formData.productId],
    ['Estimated quantity', formData.quantity],
    ['City', formData.city],
    ['Brand', formData.brand],
    ['Product', formData.product],
    ['Inquiry type', formData.inquiryType],
    ['Message', formData.message],
  ].flatMap(([label, value]) => value?.trim() ? [`${label}: ${value.trim()}`] : []);
  return whatsappLink(['Hello Aquahevan Enterprise, I have an inquiry from your website.', ...details].join('\n'));
}

let submissionPending = false;

export async function submitInquiry(formData, botcheck = false, accessKey = import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY) {
  const name = formData.name?.trim();
  if (botcheck) return failure('invalid');
  if (!name) return failure('name');

  const phone = normalizePhone(formData.phone);
  if (!phone) return failure('phone');

  if (formData.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) return failure('email');
  if (formData.quantity?.trim() && !/^[1-9]\d*$/.test(formData.quantity.trim())) return failure('quantity');

  const key = accessKey?.trim();
  if (!key) return failure('configuration');
  if (submissionPending) return failure('busy');

  const body = {
    access_key: key,
    subject: 'New Factory Inquiry - Aquahevan Website',
    from_name: 'Aquahevan Enterprise Website',
    name,
    phone,
  };
  for (const field of ['email', 'city', 'brand', 'product', 'inquiryType', 'message', 'company', 'country', 'businessType', 'category', 'quantity', 'model', 'productId']) {
    const value = formData[field]?.trim();
    if (value) body[field] = value;
  }

  submissionPending = true;
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'omit',
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });

    if (response.status === 429) return failure('rateLimit');
    if (response.status >= 500 || response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) {
      return failure('unavailable');
    }

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return failure(response.status === 403 ? 'verification' : 'unavailable');
    }
    const providerMessage = [data?.message, data?.body?.message, data?.error?.message, data?.error]
      .filter((value) => typeof value === 'string').join(' ');

    if (/access[ _-]?key|form id|domain (?:is )?not allowed/i.test(providerMessage) || response.status === 401) {
      return failure('configuration');
    }
    if (/captcha|spam|botcheck|verification[ _-]required/i.test(providerMessage) || response.status === 403) {
      return failure('verification');
    }

    return response.status === 200 && data?.success === true ? { success: true } : failure('rejected');
  } catch (error) {
    return failure(error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    submissionPending = false;
  }
}
