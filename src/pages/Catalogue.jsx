import { masterpieceLogoSrcSet } from '../data/masterpieceBrand';
import '../styles/showroom.css';
import '../styles/catalogue.css';
import { coverSizes, responsiveImage } from '../data/responsiveImages';
import { Download } from 'lucide-react';
import { catalogues } from '../data/catalogues';

export default function Catalogue() {
  return (
    <div className="showroom catalogue-page">
      <header className="showroom-wrap showroom-intro catalogue-intro">
        <h1>Product Catalogues</h1>
        <p className="showroom-intro-copy">Discover our premium bathroom fittings, architectural hardware and designer accessories collections.</p>
      </header>

      <div className="showroom-wrap catalogue-grid">
        {catalogues.map(({ id, name, subtitle, logo, cover, format, size, downloadLabel, downloadUrl }, index) => (
          <article className="catalogue-card" data-brand={id} key={id} aria-labelledby={`catalogue-${id}`}>
            <div className="catalogue-cover-stage">
              <img className="catalogue-cover" {...responsiveImage(cover.src, coverSizes(cover))} alt={cover.alt}
                fetchPriority={index === 0 ? 'high' : undefined} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
            </div>

            <div className="catalogue-card-body">
              <div className="catalogue-card-identity">
                <div>
                  <h2 id={`catalogue-${id}`}>{name}</h2>
                  <p>{subtitle}</p>
                </div>
                <div className={`catalogue-brand-mark catalogue-brand-mark-${id}`}>
                  <img src={logo} srcSet={id === 'masterpiece' ? masterpieceLogoSrcSet : undefined} sizes={id === 'masterpiece' ? '96px' : undefined} alt={id === 'aquahevan' ? 'ORESA, the current bathroom fittings brand of Aquahevan Enterprise' : ''} width="96" height="40" loading={id === 'aquahevan' ? 'lazy' : undefined} decoding="async" />
                </div>
              </div>

              <p className="catalogue-summary">{id === 'aquahevan'
                ? 'This is Aquahevan Enterprise’s existing Waterweg catalogue. It includes faucet ranges, health faucets, hand showers, overhead showers and fitting accessories. Use the printed product reference when making an enquiry.'
                : 'The Masterpiece PDF covers bathroom accessories, mortise door handles, cabinet and other handles, knobs and related hardware. Use its design numbers and finish references to identify your shortlist.'}</p>
              <p className="showroom-kicker catalogue-file-details"><span>{format}</span><span>{size}</span></p>
              <a
                className="catalogue-download"
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download Catalogue — ${downloadLabel || name}, ${format}, ${size}`}
              >
                <Download size={17} aria-hidden="true" /> {downloadLabel || 'Download Catalogue'}
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="showroom-wrap showroom-buyer-guide" aria-labelledby="catalogue-help">
        <div>
          <h2 id="catalogue-help">Choose a catalogue for your enquiry.</h2>
          <p>Browse the ORESA range in Products. Use the original Waterweg PDF for taps, showers and related fittings, or the Masterpiece PDF for hardware and bathroom accessories. The downloadable ranges extend beyond the models displayed on this website.</p>
          <a className="showroom-link" href="/products">Browse the website product collections</a>
        </div>
        <div>
          <h3>Keep the reference with your shortlist</h3>
          <p>Send the PDF name, printed page, product name or design number, preferred finish and quantity. Catalogue references may differ from website model names, so include the relevant page when asking us to identify an item.</p>
          <h3>Confirm the details before ordering</h3>
          <p>Ask our team to confirm the product source, specification, supplied components, current options and commercial terms. Include the application and delivery destination in your enquiry.</p>
          <a className="showroom-link" href="/contact">Prepare a catalogue enquiry</a>
        </div>
      </section>
      <p className="showroom-wrap catalogue-download-note">If Google Drive asks for confirmation, select <strong>Download anyway</strong>.</p>
    </div>
  );
}
