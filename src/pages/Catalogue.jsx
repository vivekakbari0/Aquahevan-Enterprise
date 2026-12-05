import { Download } from 'lucide-react';
import { catalogues } from '../data/catalogues';

export default function Catalogue() {
  return (
    <div className="container catalogue-page">
      <header className="catalogue-intro">
        <h1>Product Catalogues</h1>
        <p>Discover our premium bathroom fittings, architectural hardware and designer accessories collections.</p>
      </header>

      <div className="catalogue-grid">
        {catalogues.map(({ id, name, subtitle, logo, cover, format, size, downloadUrl }) => (
          <article className="catalogue-card" key={id} aria-labelledby={`catalogue-${id}`}>
            <div className="catalogue-cover-stage">
              <img className="catalogue-cover" {...cover} decoding="async" />
            </div>

            <div className="catalogue-card-body">
              <div className="catalogue-card-identity">
                <div>
                  <h2 id={`catalogue-${id}`}>{name}</h2>
                  <p>{subtitle}</p>
                </div>
                <div className={`catalogue-brand-mark catalogue-brand-mark-${id}`}>
                  <img src={logo} alt="" width="96" height="40" decoding="async" />
                </div>
              </div>

              <p className="catalogue-file-details"><span>{format}</span><span>{size}</span></p>
              <a
                className="btn-primary catalogue-download"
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

      <p className="catalogue-download-note">If Google Drive asks for confirmation, select <strong>Download anyway</strong>.</p>
    </div>
  );
}
