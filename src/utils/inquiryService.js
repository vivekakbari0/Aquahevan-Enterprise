import { companyInfo } from '../data/companyData.js';

export async function submitInquiry(formData) {
  if (!formData.name?.trim() || !formData.phone?.trim()) return { success: false };

  const timestamp = new Date().toLocaleString('en-IN', { 
    timeZone: 'Asia/Kolkata',
    day: '2-digit', 
    month: 'short', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  const newRecord = {
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: formData.name ? formData.name.trim() : '',
    phone: formData.phone ? formData.phone.trim() : '',
    email: formData.email ? formData.email.trim() : '',
    brand: formData.brand || 'MASTERPIECE Brass Hardware',
    product: formData.product || 'General Catalog Inquiry',
    inquiryType: formData.inquiryType || 'Dealer / Distribution',
    city: formData.city ? formData.city.trim() : '',
    message: formData.message ? formData.message.trim() : '',
    createdAt: new Date().toISOString()
  };

  const emailPayload = {
    _subject: `New Factory Lead: ${newRecord.name} (${newRecord.phone}) - Aquahevan Website`,
    _template: 'table',
    _captcha: 'false',
    'Customer Name': newRecord.name,
    'Mobile / WhatsApp': newRecord.phone,
    'Email Address': newRecord.email || 'Not Provided',
    'City & State': newRecord.city || 'Not Provided',
    'Brand Interested': newRecord.brand,
    'Product / Requirement': newRecord.product,
    'Inquiry Type': newRecord.inquiryType,
    'Message / Specifications': newRecord.message || 'Standard inquiry received from website.',
    'Submitted At': timestamp
  };

  const [backend, email] = await Promise.all([
    postInquiry('/api/inquiries', newRecord),
    postInquiry(`https://formsubmit.co/ajax/${companyInfo.email}`, emailPayload),
  ]);
  const success = Boolean(backend || email);
  const record = backend?.inquiry || newRecord;

  // Keep the browser record for the existing management view, including offline attempts.
  try {
    const existing = getStoredInquiries();
    const updated = existing.filter((item) => !(
      item.deliveryPending &&
      ['name', 'phone', 'email', 'brand', 'product', 'inquiryType', 'city', 'message']
        .every((field) => item[field] === record[field])
    ));
    updated.unshift({ ...record, deliveryPending: !success });
    localStorage.setItem('aquahevan_inquiries', JSON.stringify(updated));
  } catch {
    // A blocked storage API does not determine whether the business received an inquiry.
  }

  return { success };
}

async function postInquiry(url, payload) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;

    const data = await response.json();
    return data.success === true || data.success === 'true' ? data : null;
  } catch {
    return null;
  }
}

export function getStoredInquiries() {
  try {
    return JSON.parse(localStorage.getItem('aquahevan_inquiries') || '[]');
  } catch (err) {
    return [];
  }
}

export function deleteStoredInquiry(id) {
  try {
    const existing = JSON.parse(localStorage.getItem('aquahevan_inquiries') || '[]');
    const updated = existing.filter(item => item.id !== id);
    localStorage.setItem('aquahevan_inquiries', JSON.stringify(updated));
    return updated;
  } catch (err) {
    return [];
  }
}
