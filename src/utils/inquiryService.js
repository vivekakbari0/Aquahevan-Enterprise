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

  const inquiry = {
    name: formData.name ? formData.name.trim() : '',
    phone: formData.phone ? formData.phone.trim() : '',
    email: formData.email ? formData.email.trim() : '',
    brand: formData.brand || 'MASTERPIECE Brass Hardware',
    product: formData.product || 'General Catalog Inquiry',
    inquiryType: formData.inquiryType || 'Dealer / Distribution',
    city: formData.city ? formData.city.trim() : '',
    message: formData.message ? formData.message.trim() : ''
  };

  const emailPayload = {
    _subject: 'New Factory Inquiry - Aquahevan Website',
    _template: 'table',
    _captcha: 'false',
    'Customer Name': inquiry.name,
    'Mobile / WhatsApp': inquiry.phone,
    'Email Address': inquiry.email || 'Not Provided',
    'City & State': inquiry.city || 'Not Provided',
    'Brand Interested': inquiry.brand,
    'Product / Requirement': inquiry.product,
    'Inquiry Type': inquiry.inquiryType,
    'Message / Specifications': inquiry.message || 'Standard inquiry received from website.',
    'Submitted At': timestamp
  };

  const [backend, email] = await Promise.all([
    postInquiry('/api/inquiries', inquiry),
    postInquiry(`https://formsubmit.co/ajax/${companyInfo.email}`, emailPayload),
  ]);
  return { success: backend || email };
}

async function postInquiry(url, payload) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;

    const data = await response.json();
    return data.success === true || data.success === 'true';
  } catch {
    return false;
  }
}
