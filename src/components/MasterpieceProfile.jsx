import { masterpieceLogoSrcSet } from '../data/masterpieceBrand';
import '../styles/masterpiece.css';
import { responsiveImage } from '../data/responsiveImages';
import { useLayoutEffect, useRef } from 'react';
import {
  ArrowRight, Bath, Building2, CookingPot, Dumbbell, Gem, Hospital, House, Layers, Shield, Sofa, Sparkles, Wrench, X,
} from 'lucide-react';
import { masterpieceLogo, masterpieceProducts, masterpieceProductsHref } from '../data/masterpiece';

const art = '/images/masterpiece/brand/';
const layers = [
  ['Chrome', '0.25–0.75 microns', 'chrome'],
  ['Nickel', '12–25 microns', 'nickel'],
  ['Copper', '3–5 microns', 'copper'],
];
const advantages = [
  ['Material selection', 'Masterpiece emphasizes material quality in its hardware and bath designs.', Gem],
  ['Durability-focused design', 'Construction and finish choices are presented with everyday use in mind.', Shield],
  ['Easy installation', 'Ease of installation is a design aim.', Wrench],
  ['Integrated styling', 'Coordinated shapes and finishes carry across collections.', Layers],
  ['Anti-collision design concept', 'Some design concepts consider how fittings meet surrounding surfaces.', Shield],
  ['Premium surface finishes', 'Selected designs offer plated, matt or two-tone finishes.', Sparkles],
];
const finishes = [
  ['Chrome', 'creast-3943-liquid-soap-dispenser'],
  ['PVD Gold', 'sere-gold-napkin-ring'],
  ['PVD Rose Gold', 's-thetic-rose-gold-tumbler-holder'],
  ['Piano Black (PVD)', 'fantatik-black-brass-soap-dish'],
  ['Z Black', 'combo-brass-z-black-bathroom-organizer'],
  ['Antique and matt options', 'mortise-door-handle-9031'],
  ['Two-tone Z Black and Gold', 'ikonik-black-gold-robe-hook'],
];
const applications = [
  ['Kitchens', CookingPot], ['Interiors', Sofa], ['Bathrooms', Bath], ['Gyms', Dumbbell],
  ['Residential spaces', House], ['Commercial spaces', Building2], ['Hospitals', Hospital], ['Urban centres', Building2],
];

export default function MasterpieceProfile({ opener, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    closeRef.current.focus();

    return () => {
      dialog.close();
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function handleKeyDown(event) {
    if (event.key !== 'Tab') return;
    const first = closeRef.current;
    const last = dialogRef.current.querySelector('.masterpiece-profile-cta a');
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog
      className="masterpiece-profile"
      aria-labelledby="masterpiece-profile-title"
      ref={dialogRef}
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="masterpiece-profile-shell">
        <header className="masterpiece-profile-header">
          <img src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="96px" alt="Masterpiece" width="385" height="161" />
          <button type="button" ref={closeRef} onClick={onClose} aria-label="Close Masterpiece profile"><X aria-hidden="true" size={22} /></button>
        </header>

        <div className="masterpiece-profile-body">
          <section className="masterpiece-profile-intro">
            <div>
              <p className="masterpiece-profile-kicker">Jamnagar, Gujarat</p>
              <h2 id="masterpiece-profile-title">Masterpiece — A Legacy of Craftsmanship &amp; Excellence</h2>
              <p>Rooted in Jamnagar’s metalworking tradition, Masterpiece brings distinctive design, precision and functionality to architectural hardware and bathroom accessories. Art and architecture inspire the brand’s designs.</p>
            </div>
            <figure className="masterpiece-profile-legacy">
              <img src={art + '42-years-legacy.webp'} alt="Masterpiece 42 years of legacy artwork" width="551" height="214" />
            </figure>
          </section>

          <section className="masterpiece-profile-split">
            <figure className="masterpiece-profile-award">
              <img src={art + 'design-award-2023.webp'} alt="Original framed 2023 India Design Awards plaque for Masterpiece Bath" width="233" height="302" />
            </figure>
            <div>
              <p className="masterpiece-profile-kicker">Recognition</p>
              <h3>India Design Awards 2023</h3>
              <p>Blindwink presented the award to <strong>Masterpiece Bath</strong>.</p>
              <blockquote>“India’s Premium &amp; Finest Quality Of Solid Virgin Brass Bathroom Accessories &amp; Mortise Handle”</blockquote>
            </div>
          </section>

          <section className="masterpiece-profile-split masterpiece-profile-material">
            <img src={art + 'virgin-brass-emblem.webp'} alt="Original golden Solid Virgin Brass emblem" width="89" height="80" />
            <div>
              <h3>Solid Virgin Brass</h3>
              <p>Masterpiece highlights solid virgin brass as part of its approach to material quality, craftsmanship and durability. Material varies by model. Check the product details for the material specified for each model.</p>
            </div>
          </section>

          <section>
            <h3>Quality Credentials</h3>
            <p>The documents shown include an INTERCERT ISO 9001:2015 registration certificate and a QSA International certificate referencing CE marking for Master Piece Bath. The documents list hardware, furniture fittings, bath fittings and sanitary parts among their scope. Current validity and model-specific coverage have not been independently verified.</p>
            <figure className="masterpiece-profile-marks">
              <img src={art + 'catalogue-certification-marks.webp'} alt="ISO 9001:2015 and CE graphics, IAF and accompanying accreditation marks" width="225" height="135" loading="lazy" />
            </figure>
            <div className="masterpiece-profile-certificates">
              <figure>
                <img src={art + 'intercert-certificate.webp'} alt="INTERCERT ISO 9001:2015 certificate photograph" width="209" height="304" loading="lazy" />
                <figcaption>INTERCERT · ISO 9001:2015</figcaption>
              </figure>
              <figure>
                <img src={art + 'qsa-certificate.webp'} alt="QSA International certificate photograph showing the CE mark" width="206" height="304" loading="lazy" />
                <figcaption>QSA International · CE documentation</figcaption>
              </figure>
            </div>
          </section>

          <section>
            <h3>Engineering &amp; Performance Standards</h3>
            <p>Masterpiece lists multilayer plating and a <strong>48-hour salt spray test per ASTM B117</strong> for applicable products and finishes. Confirm the specifications for the model and finish you select.</p>
            <div className="masterpiece-profile-engineering">
              <figure className="masterpiece-profile-cross-section">
                <div className="plating-diagram" aria-hidden="true"><div><div><div /></div></div></div>
                <figcaption>Plating cross-section, schematic</figcaption>
              </figure>
              <dl className="masterpiece-profile-layers">
                {layers.map(([name, thickness, color]) => (
                  <div key={name}><dt><span className={`plating-swatch ${color}`} />{name}</dt><dd>{thickness}</dd></div>
                ))}
              </dl>
            </div>
          </section>

          <section>
            <h3>Product Advantages</h3>
            <ul className="masterpiece-profile-advantages">
              {advantages.map(([title, description, Icon]) => (
                <li key={title}><Icon aria-hidden="true" size={20} /><div><strong>{title}</strong><p>{description}</p></div></li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Premium Finishes</h3>
            <div className="masterpiece-profile-finishes">
              {finishes.map(([finish, slug]) => {
                const product = masterpieceProducts.find((entry) => entry.slug === slug);
                return (
                  <figure key={slug}>
                    <img {...responsiveImage(product.image, 'auto, 160px')} alt={product.imageAlt} loading="lazy" decoding="async" />
                    <figcaption><strong>{finish}</strong><span>{product.name}</span></figcaption>
                  </figure>
                );
              })}
            </div>
          </section>

          <section>
            <h3>Application Areas</h3>
            <p>Model suitability depends on the installation.</p>
            <ul className="masterpiece-profile-applications">
              {applications.map(([title, Icon]) => <li key={title}><Icon aria-hidden="true" size={23} />{title}</li>)}
            </ul>
          </section>

          <footer className="masterpiece-profile-cta">
            <a href={masterpieceProductsHref}>Explore Masterpiece Products <ArrowRight aria-hidden="true" size={18} /></a>
          </footer>
        </div>
      </div>
    </dialog>
  );
}
