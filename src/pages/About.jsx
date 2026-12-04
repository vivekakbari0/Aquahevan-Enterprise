import { 
  CheckCircle2, 
  ArrowRight,
  MapPin,
  Flame,
  Layers,
  BadgeCheck
} from 'lucide-react';

export default function About({ onInquire }) {
  return (
    <div className="page-wrapper">
      {/* Header Banner */}
      <section style={{ padding: '3.5rem 0 2.5rem 0', textAlign: 'center', background: 'radial-gradient(ellipse at top, rgba(222, 211, 196, 0.08) 0%, transparent 60%)' }}>
        <div className="container">
          <span className="badge-gold">Jamnagar Factory Heritage</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginTop: '0.85rem', marginBottom: '1rem' }}>
            The Story of <span className="text-gold-gradient">Aquahevan Enterprise</span>
          </h1>
          <div className="gold-divider gold-divider-center"></div>
          <p style={{ maxWidth: '760px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.08rem', lineHeight: 1.7 }}>
            Aquahevan Enterprise manufactures, wholesales and retails bathroom fittings in Dared, Jamnagar, Gujarat. Our team also handles enquiries for Masterpiece hardware.
          </p>
        </div>
      </section>

      {/* Main Story & Factory Metallurgy Grid */}
      <section className="container section-spacing">
        <div className="about-hero-grid">
          <div>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>Direct Factory Lineage</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)' }}>
              Bathroom Fittings and Hardware from Jamnagar
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              <strong>Aquahevan Enterprise</strong> serves trade and retail customers from Jamnagar, Gujarat.
            </p>
            <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: '1.75rem' }}>
              Our product range includes showers, body jets, faucets, plumbing accessories and Masterpiece Brass Hardware. Contact our team for current model and ordering information.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={18} color="var(--accent-champagne)" />
                <span style={{ color: '#f8fafc', fontWeight: '500' }}>Direct Factory Manufacturing in Jamnagar, Gujarat</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={18} color="var(--accent-champagne)" />
                <span style={{ color: '#f8fafc', fontWeight: '500' }}>Masterpiece Brass Hardware</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={18} color="var(--accent-champagne)" />
                <span style={{ color: '#f8fafc', fontWeight: '500' }}>Aquahevan Bathroom Fittings and Plumbing Accessories</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={18} color="var(--accent-champagne)" />
                <span style={{ color: '#f8fafc', fontWeight: '500' }}>Wholesale and Retail Inquiries</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => onInquire({ brand: 'General Inquiry', product: 'Dealership & Direct Supply Terms' })}
            >
              <span>Connect with Vivek Akbari</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Image Showcase Card */}
          <div className="about-image-card">
            <img
              src="/assets/hero/factory_craft_hero.jpg"
              alt="Brass casting beside a finished handle and hardware"
              width="1376"
              height="768"
              loading="lazy"
              decoding="async"
              srcSet="/assets/hero/factory-craft-768.webp 768w, /assets/hero/factory-craft-960.webp 960w, /assets/hero/factory-craft-1376.webp 1376w"
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            <div style={{ padding: '1.25rem', background: 'var(--bg-card)', borderTop: '1px solid var(--border-dark)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                <MapPin size={16} color="var(--accent-champagne)" />
                <span style={{ color: '#f8fafc', fontWeight: '600', fontSize: '0.95rem' }}>
                  Jamnagar, Gujarat, India
                </span>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: 0 }}>
                GIDC Phase 2, Dared
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Engineering Pillars */}
      <section className="section-spacing" style={{ background: 'rgba(13, 16, 23, 0.75)', borderTop: '1px solid var(--border-dark)', borderBottom: '1px solid var(--border-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
            <span className="badge-gold">Product and Trade Information</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.4rem)', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
              Planning Your Product Inquiry
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Share your requirements with our Jamnagar team before you order.
            </p>
          </div>

          <div className="craft-pillars-grid">
            <div className="craft-pillar-card">
              <div className="strength-icon-box">
                <Flame size={24} color="var(--accent-champagne)" />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>
                Materials and Dimensions
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Identify the model you are considering and ask for its material, dimensions and installation details.
              </p>
            </div>

            <div className="craft-pillar-card">
              <div className="strength-icon-box" style={{ background: 'rgba(114, 179, 216, 0.08)', borderColor: 'rgba(114, 179, 216, 0.3)' }}>
                <Layers size={24} color="#72b3d8" />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>
                Finish Options
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Ask which finishes are available for the model you have selected.
              </p>
            </div>

            <div className="craft-pillar-card">
              <div className="strength-icon-box" style={{ background: 'rgba(74, 222, 128, 0.08)', borderColor: 'rgba(74, 222, 128, 0.3)' }}>
                <BadgeCheck size={24} color="#4ade80" />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>
                Order Details
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Contact our team to confirm availability, quantities and any applicable terms before placing an order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Direct Factory Promise */}
      <section className="container section-spacing">
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--accent-border)', borderRadius: 'var(--radius-md)', padding: 'clamp(2rem, 4vw, 3.5rem)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ maxWidth: '750px' }}>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>Factory Contact</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>
              Talk to Our Jamnagar Team
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.8, marginBottom: '2rem' }}>
              We welcome inquiries from retail customers, dealers, architects and project teams. Tell us what you need and which products you are considering.
            </p>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f8fafc' }}>
                Vivek Akbari
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--accent-champagne)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Managing Director, Aquahevan Enterprise
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
