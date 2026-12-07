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
        {catalogues.map(({ id, name, subtitle, logo, cover, format, size, downloadUrl }, index) => (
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
                  <img src={logo} srcSet={id === 'masterpiece' ? masterpieceLogoSrcSet : undefined} sizes={id === 'masterpiece' ? '96px' : undefined} alt="" width="96" height="40" decoding="async" />
                </div>
              </div>

              <p className="showroom-kicker catalogue-file-details"><span>{format}</span><span>{size}</span></p>
              <a
                className="catalogue-download"
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download Catalogue — ${name}, ${format}, ${size}`}
              >
                <Download size={17} aria-hidden="true" /> Download Catalogue
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="showroom-wrap catalogue-download-note">If Google Drive asks for confirmation, select <strong>Download anyway</strong>.</p>
    </div>
  );
}
