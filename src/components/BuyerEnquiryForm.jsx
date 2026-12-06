import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { inquiryWhatsAppUrl } from '../utils/inquiryService';
import { useInquiryForm } from '../utils/useInquiryForm';
import { productsData } from '../data/productsData';
import '../styles/buyer-contact.css';

const businessTypes = ['Wholesaler', 'Distributor', 'Dealer', 'Retailer', 'Architect or interior designer', 'Project buyer', 'International buyer', 'Individual customer', 'Other'];
const productCategories = [...new Set(productsData.map(({ category }) => category))].sort();
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const countries = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ').map((code) => countryNames.of(code)).sort((a, b) => a.localeCompare(b, 'en'));

const fields = [
  ['name', 'Full name', 'text', 'name', true],
  ['company', 'Company name', 'text', 'organization'],
  ['email', 'Email address', 'email', 'email'],
  ['phone', 'Phone number', 'tel', 'tel', true],
  ['country', 'Country', 'text', 'country-name'],
  ['city', 'City', 'text', 'address-level2'],
];

const emptyFields = {
    name: '', phone: '', email: '', company: '', country: '', city: '',
    businessType: '', category: '', quantity: '', message: '',
};

export default function BuyerEnquiryForm({ initialData, onClose, onSuccess, successTitleId }) {
  const id = useId();
  const successHeading = useRef(null);
  const [form, setForm] = useState(() => ({ ...emptyFields, ...initialData }));
  const { loading, error, submitted, handleSubmit, resetSubmission } = useInquiryForm(form);
  useEffect(() => {
    if (!submitted) return;
    onSuccess?.();
    successHeading.current?.focus({ preventScroll: true });
  }, [submitted, onSuccess]);
  const whatsapp = inquiryWhatsAppUrl(form);
  const setField = ({ target }) => setForm((previous) => ({ ...previous, [target.name]: target.value }));

  if (submitted) return (
    <div className="buyer-confirmation" role="status">
      <span className="buyer-confirmation-mark" aria-hidden="true"><Check size={30} /></span>
      <h3 id={successTitleId} tabIndex={-1} ref={successHeading}>Enquiry received.</h3>
      <p className="buyer-confirmation-thanks">Thank you for connecting with us.</p>
      <p>Our team will review your requirements and get in touch with you.</p>
      <div className="buyer-actions">
        <button type="button" className="buyer-button" onClick={onClose || (() => {
          setForm({ ...emptyFields, ...initialData });
          resetSubmission();
        })}>{onClose ? 'Continue exploring' : 'Start a new enquiry'}</button>
        <a className="buyer-link" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> Follow up on WhatsApp</a>
      </div>
    </div>
  );

  return (
    <form className="buyer-form" onSubmit={handleSubmit} aria-busy={loading}>
      {initialData?.product && <div className="buyer-prefill">
        <span>{[initialData.brand, initialData.model || initialData.productId].filter(Boolean).join(' · ')}</span>
        <label>Product of Interest<input readOnly value={initialData.product} /></label>
      </div>}
      <p className="buyer-form-note">Only your name and phone number are required. For numbers outside India, include the country code.</p>
      <fieldset disabled={loading} className="buyer-fields">
        {fields.map(([name, label, type, autoComplete, required]) => (
          <label key={name}>{label}{required && ' *'}
            <input name={name} type={type} autoComplete={autoComplete} required={required} maxLength={type === 'tel' ? 32 : 254}
              list={name === 'country' ? `${id}-countries` : undefined}
              placeholder={type === 'tel' ? '+91 ××××× ×××××' : undefined} value={form[name] || ''} onChange={setField} />
          </label>
        ))}
        <datalist id={`${id}-countries`}>{countries.map((country) => <option key={country} value={country} />)}</datalist>
        <label>Business type
          <select name="businessType" value={form.businessType} onChange={setField}>
            <option value="">Select a business type</option>
            {businessTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Product category
          <select name="category" value={form.category} onChange={setField}>
            <option value="">Select a category</option>
            {productCategories.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Estimated quantity<input name="quantity" type="number" min="1" step="1" inputMode="numeric" value={form.quantity} onChange={setField} /></label>
        <label className="buyer-message">Enquiry message<textarea name="message" rows="4" maxLength="3000" value={form.message} onChange={setField} /></label>
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />
      </fieldset>
      {error && <p role="alert" className="buyer-error">{error}</p>}
      <div className="buyer-actions">
        <button type="submit" className="buyer-button" disabled={loading}>{loading ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={16} aria-hidden="true" /></button>
        <a className="buyer-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Send details on WhatsApp</a>
      </div>
    </form>
  );
}
