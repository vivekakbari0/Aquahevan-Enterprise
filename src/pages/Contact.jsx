import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { pages } from '../data/pages';
import BuyerEnquiryForm from '../components/BuyerEnquiryForm';

export default function Contact() {
  return (
    <div className="buyer-contact">
      <header className="buyer-shell buyer-hero">
        <div>
          <p className="buyer-kicker">Jamnagar, Gujarat · India</p>
          <h1>Contact Aquahevan <em>Enterprise.</em></h1>
        </div>
        <div className="buyer-hero-copy">
          <p>Talk to our team about bathroom fittings, Masterpiece hardware or a trade order. Share the models, quantities and requirements you have in mind.</p>
          <div className="buyer-actions">
            <a className="buyer-button" href="#trade-enquiry">Start an enquiry <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="buyer-link" href={pages.catalogue.path}>Browse catalogues</a>
          </div>
        </div>
      </header>

      <div className="buyer-ivory">
        <div className="buyer-shell buyer-contact-grid">
          <section className="buyer-directory" aria-labelledby="contact-directory">
            <p className="buyer-kicker">Contact details</p>
            <h2 id="contact-directory">Our Jamnagar office</h2>
            <address>{companyInfo.fullAddress}</address>
            <dl>
              <div><dt>Phone</dt><dd><a href={companyInfo.callUrl}>{companyInfo.phoneDisplay}</a></dd></div>
              <div><dt>Email</dt><dd><a href={companyInfo.emailUrl}>{companyInfo.email}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">Message our team</a></dd></div>
              <div><dt>Business hours</dt><dd>Call or message us to confirm opening hours before visiting.</dd></div>
            </dl>
            <a className="buyer-link" href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> Get directions</a>
          </section>
          <section className="buyer-enquiry-section" id="trade-enquiry" aria-labelledby="buyer-enquiry-title">
            <p className="buyer-kicker">General and trade enquiries</p>
            <h2 id="buyer-enquiry-title">Tell us what you need.</h2>
            <BuyerEnquiryForm />
          </section>
        </div>
      </div>

      <section className="buyer-shell buyer-location" aria-labelledby="buyer-location-title">
        <div>
          <p className="buyer-kicker">Find us</p>
          <h2 id="buyer-location-title">Visit us in Dared.</h2>
          <p>{companyInfo.fullAddress}</p>
          <a className="buyer-link" href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer">Open Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <iframe title="Aquahevan Enterprise location on Google Maps" src={companyInfo.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </div>
  );
}
