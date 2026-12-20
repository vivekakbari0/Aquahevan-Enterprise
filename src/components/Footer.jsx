import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { pages } from '../data/pages';
import { masterpieceLogoSrcSet, masterpieceLogo, masterpieceProductsHref } from '../data/masterpieceBrand';
import { companyInfo } from '../data/companyData';
import { catalogues } from '../data/catalogues';
import '../styles/buyer-contact.css';

const InstagramIcon = ({ size = 16, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const pageLinks = [
  ['Home', pages.home.path],
  ['Products', pages.products.path],
  ['Catalogue', pages.catalogue.path],
  ['About Us', pages.about.path],
  ['Manufacturing', pages.manufacturing.path],
  ['Contact', pages.contact.path],
];

const collectionLinks = [
  ['Overhead showers', pages.overheadShowers.path],
  ['Hand showers', pages.handShowers.path],
  ['Health faucets', pages.healthFaucets.path],
  ['Brass door hardware', pages.doorHandles.path],
  ['Masterpiece collections', masterpieceProductsHref],
];

export default function Footer() {
  return (
    <footer className="editorial-footer buyer-footer">
      <div className="editorial-shell">
        <div className="editorial-footer-grid">
          <div className="editorial-footer-brand">
            <a href={pages.home.path} className="editorial-footer-logo" aria-label="Aquahevan Enterprise home">
              <img src="/assets/brand/oresa-logo.webp" width="3000" height="2456" alt="ORESA" loading="lazy" decoding="async" fetchPriority="low" />
            </a>
            <a className="buyer-footer-masterpiece" href={masterpieceProductsHref}><img src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="91px" width="385" height="161" alt="Masterpiece collections" loading="lazy" decoding="async" /></a>
            <p>Aquahevan Enterprise</p>
            <p>ORESA bathroom fittings manufacturing and wholesale in Jamnagar, Gujarat.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>{pageLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </nav>
          <nav aria-label="Footer collections">
            <h2>Collections</h2>
            <ul>{collectionLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </nav>
          <div>
            <h2>Factory &amp; office</h2>
            <ul className="editorial-footer-contact">
              <li><MapPin size={16} aria-hidden="true" /><a href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer">{companyInfo.fullAddress}</a></li>
              <li><Phone size={16} aria-hidden="true" /><a href={companyInfo.callUrl}>{companyInfo.phoneDisplay}</a></li>
              <li><Mail size={16} aria-hidden="true" /><a href={companyInfo.emailUrl}>{companyInfo.email}</a></li>
            </ul>
            <div className="editorial-footer-social">
              <a href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Direct Chat"><MessageSquare size={17} aria-hidden="true" /></a>
              <a href={companyInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Profile"><InstagramIcon size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <nav className="buyer-footer-catalogues" aria-label="Catalogue downloads">
          {catalogues.map(({ id, name, downloadLabel, downloadUrl }) => <a key={id} href={downloadUrl} target="_blank" rel="noopener noreferrer">{downloadLabel || `Download ${name} catalogue`} <span aria-hidden="true">↗</span></a>)}
          <a href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer">Google Maps directions <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="editorial-footer-bottom">
          <span>{companyInfo.copyright}</span><span>Jamnagar, Gujarat · India</span>
        </div>
      </div>
    </footer>
  );
}
