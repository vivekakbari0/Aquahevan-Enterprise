import { companyInfo } from '../data/companyData.js';

export async function submitInquiry(formData, honeypot = '') {
  const name = formData.name?.trim();
  const phone = formData.phone?.trim();
  const digits = phone?.replace(/\D/g, '').length ?? 0;
  if (!name || !/^\+?[\d(). -]+$/.test(phone || '') || digits < 7 || digits > 15 || honeypot) {
    return { success: false };
  }

  const payload = {
    _subject: 'New Factory Inquiry - Aquahevan Website',
    _template: 'table',
    _honey: '',
    name,
    phone,
    email: formData.email?.trim() || '',
    city: formData.city?.trim() || '',
    brand: formData.brand,
    product: formData.product?.trim(),
    inquiryType: formData.inquiryType,
    message: formData.message?.trim() || '',
  };

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${companyInfo.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000),
    });

    if (!response.ok) return { success: false };

    const data = await response.json();
    const accepted = data?.success === true || data?.success === 'true';
    const activationPending = /not activated|needs? activation|activate your form|activation email|confirm your email/i.test(data?.message || '');
    return { success: accepted && !activationPending };
  } catch {
    return { success: false };
  }
}
