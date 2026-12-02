import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const lengths = {
  name: 120, phone: 32, email: 254, city: 150, brand: 150, product: 250, inquiryType: 150, message: 4000
};

export function normalizeInquiry(body) {
  const record = {};
  for (const [field, length] of Object.entries(lengths)) {
    const value = body?.[field] ?? '';
    if (typeof value !== 'string' || value.trim().length > length) return null;
    record[field] = value.trim();
  }

  if (!record.name || !/^\+?[\d(). -]+$/.test(record.phone)) return null;
  const digits = record.phone.replace(/\D/g, '').length;
  if (digits < 7 || digits > 15) return null;

  return {
    ...record, id: randomUUID(), createdAt: new Date().toISOString(),
    brand: record.brand || 'General Inquiry',
    product: record.product || 'General',
    inquiryType: record.inquiryType || 'Direct Inquiry',
  };
}

export function createInquiryStore(file) {
  function read() {
    let content;
    try {
      content = fs.readFileSync(file, 'utf8');
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
    const records = JSON.parse(content);
    if (!Array.isArray(records)) throw new Error('Invalid inquiry store');
    return records;
  }

  function write(records) {
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
    const temporaryFile = path.join(path.dirname(file), `.${randomUUID()}.tmp`);
    try {
      fs.writeFileSync(temporaryFile, JSON.stringify(records, null, 2), { mode: 0o600, flag: 'wx' });
      fs.renameSync(temporaryFile, file);
    } finally {
      fs.rmSync(temporaryFile, { force: true });
    }
  }

  return { read, write };
}

function csvCell(value) {
  // Prefix spreadsheet formulas, including international numbers starting with "+".
  const text = String(value ?? '');
  const safe = /^\s*[=+\-@]|^[\t\r\n]/.test(text) ? "'" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}

export function exportInquiries(records) {
  const columns = [
    ['ID', 'id'], ['Date', 'createdAt'], ['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'],
    ['City', 'city'], ['Brand', 'brand'], ['Product', 'product'], ['Inquiry Type', 'inquiryType'], ['Message', 'message'],
  ];
  const header = columns.map(([label]) => csvCell(label)).join(',');
  const rows = records.map((record) => columns.map(([, key]) => csvCell(record[key])).join(','));
  return [header, ...rows].join('\r\n');
}
