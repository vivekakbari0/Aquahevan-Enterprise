import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Factory,
  Layers,
  BadgeCheck,
  TrendingUp,
  Truck,
  Lightbulb,
  CheckCircle2,
  Award,
  Eye
} from 'lucide-react';
import { companyInfo, strengths, trustHighlights } from '../data/companyData';
import { masterpieceLogo } from '../data/masterpiece';
import { pages } from '../data/pages';
import { productsData } from '../data/productsData';
import ProductCard from '../components/ProductCard';

export default function Home({ onQuickView, onInquire, onOpenMasterpiece }) {
  const featuredProducts = productsData.filter(p => p.featured).slice(0, 3);

  const getStrengthIcon = (iconName) => {
    switch (iconName) {
      case 'Factory': return <Factory size={22} />;
      case 'ShieldCheck': return <ShieldCheck size={22} />;
      case 'Layers': return <Layers size={22} />;
      case 'Sparkles': return <Sparkles size={22} />;
      case 'BadgeCheck': return <BadgeCheck size={22} />;
      case 'TrendingUp': return <TrendingUp size={22} />;
      case 'Truck': return <Truck size={22} />;
      case 'Lightbulb': return <Lightbulb size={22} />;
      default: return <Award size={22} />;
    }
  };

  return (
    <div className="page-wrapper">
      {/* 1. HERO SECTION (MINIMAL CLASSY LUXURY & HIGH PERFORMANCE) */}
      <section className="hero-section">
        {/* Background Image with Clean Luxury Overlay */}
        <img
          src="/assets/hero/factory_craft_hero.jpg"
          alt=""
          width="1376"
          height="768"
          fetchPriority="high"
          srcSet="/assets/hero/factory-craft-768.webp 768w, /assets/hero/factory-craft-960.webp 960w, /assets/hero/factory-craft-1376.webp 1376w"
          sizes="100vw"
          className="hero-image-bg"
        />
        <div className="hero-bg-overlay"></div>
        <div className="hero-grid-lines"></div>

        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <div className="hero-dual-grid">

            {/* Left Column: Headline, Description & Actions */}
            <div className="hero-content">
              {/* Badge with Pulse */}
              <div className="hero-badge-container">
                <span className="badge-gold badge-hero-pulse">
                  <span className="hero-pulse-dot"></span>
                  <Factory size={14} /> Direct Factory Supply • Jamnagar, Gujarat
                </span>
              </div>

              {/* Minimal Luxury Headline */}
              <h1 className="hero-title">
                Bathroom Fittings &amp; <span className="text-gold-gradient">Brass Hardware in Jamnagar</span>
              </h1>

              {/* Subtitle */}
              <p className="hero-subtitle">
                Aquahevan Enterprise manufactures, wholesales and retails showers, body jets, faucets and plumbing accessories in Jamnagar, Gujarat. Enquire with us about <strong>Masterpiece Brass Hardware</strong>.
              </p>

              {/* Hero Action Buttons */}
              <div className="hero-actions">
                <a
                  id="hero-btn-inquiry"
                  className="btn-primary btn-hero-glow"
                  href={pages.contact.path}
                >
                  <span>Direct Factory Inquiry</span>
                  <ArrowRight size={16} className="btn-arrow-motion" />
                </a>

                <a
                  id="hero-btn-catalog"
                  className="btn-secondary"
                  href={pages.products.path}
                >
                  <span>Explore Showcase Catalog</span>
                </a>
              </div>

              {/* Trust Metrics Strip */}
              <div className="hero-stats-row">
                {trustHighlights.map((stat, idx) => (
                  <div key={idx} className="hero-stat-card hero-stat-motion">
                    <div className="hero-stat-value">{stat.value}</div>
                    <div className="hero-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Hero Showcase Glass Card */}
            <div className="hero-visual-col">
              <div className="hero-showcase-glass-card">

                {/* Official Brand Logo */}
                <div className="showcase-crest-wrap" style={{ width: 'auto', height: 'auto', marginBottom: '1.25rem' }}>
                  <div className="brand-landscape-badge" style={{ height: '52px', width: '120px', borderRadius: '12px', background: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), 0 0 16px rgba(56, 189, 248, 0.3)' }}>
                    <img
                      src="/assets/brand/aquahevan-logo-240.webp"
                      alt="Aquahevan Enterprise Official Logo"
                      className="brand-official-logo"
                    />
                  </div>
                </div>

                <div className="showcase-brand-header">
                  <div className="showcase-brand-tag">Point of Origin</div>
                  <div className="showcase-brand-name text-gold-gradient">AQUAHEVAN ENTERPRISE</div>
                  <p className="showcase-brand-sub">Jamnagar Brass Industrial Hub • Gujarat (361004)</p>
                </div>

                {/* Feature Badges */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1.25rem' }}>
                  <div className="floating-feature-badge">
                    <Sparkles size={14} color="#ded3c4" />
                    <span>Masterpiece Brass Hardware</span>
                  </div>

                  <div className="floating-feature-badge">
                    <ShieldCheck size={14} color="#72b3d8" />
                    <span>Aquahevan Bathroom Fittings</span>
                  </div>

                  <div className="floating-feature-badge">
                    <CheckCircle2 size={14} color="#4ade80" />
                    <span>Wholesale &amp; Retail Inquiries</span>
                  </div>
                </div>

                {/* Live Factory Strip */}
                <div className="showcase-live-strip">
                  <span className="hero-pulse-dot" style={{ width: '6px', height: '6px' }}></span>
                  <span>GIDC Phase 2, Dared, Jamnagar</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SHORT COMPANY INTRO SECTION */}
      <section className="section-spacing" style={{ background: 'rgba(13, 16, 23, 0.7)', borderTop: '1px solid var(--border-dark)', borderBottom: '1px solid var(--border-dark)' }}>
        <div className="container">
          <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>Our Heritage & Mission</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', marginBottom: '1.25rem' }}>
              Manufacturing, Wholesale &amp; Retail in <span className="text-gold-gradient">Jamnagar</span>
            </h2>
            <div className="gold-divider gold-divider-center"></div>
            <p style={{ fontSize: '1.1rem', color: '#cbd5e1', lineHeight: 1.8, marginBottom: '2rem' }}>
              Based in Dared, Aquahevan Enterprise serves dealers, showrooms and retail customers looking for bathroom fittings and brass hardware. Visit our <a href={pages.contact.path}>contact page</a> for directions to GIDC Phase 2 or to discuss a product inquiry.
            </p>
            <a
              className="btn-secondary"
              href={pages.about.path}
            >
              <span>About Aquahevan Enterprise</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* 3. DUAL BRAND HIGHLIGHT SPOTLIGHT */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem auto' }}>
            <span className="badge-gold">Dual Brand Excellence</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', marginTop: '0.75rem', marginBottom: '0.75rem' }}>
              Aquahevan Bath Fittings &amp; Masterpiece Brass Hardware
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Browse showers, health faucets and architectural door hardware by collection.
            </p>
          </div>

          <div className="brand-spotlight-grid">

            {/* Aquahevan Brand Card */}
            <div className="brand-card aquahevan">
              <div>
                <div className="brand-card-header">
                  <div className="brand-card-identity">
                    <span className="badge-aqua">Bathroom Fittings</span>
                    <div className="brand-landscape-badge brand-card-badge">
                      <img src="/assets/brand/aquahevan-logo-240.webp" alt="Aquahevan Official Logo" className="brand-official-logo" />
                    </div>
                  </div>
                  <h3 className="brand-card-title" style={{ color: '#72b3d8' }}>Aquahevan</h3>
                  <p style={{ color: '#72b3d8', fontSize: '0.95rem', fontWeight: '500' }}>
                    Premium Bathroom & Hydro Plumbing Solutions
                  </p>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Explore overhead and hand showers, health faucets, body jets and plumbing accessories for bathroom projects.
                </p>

                <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '600' }}>
                  Core Collections:
                </div>
                <div className="brand-category-pills">
                  <a className="category-pill" href={pages.overheadShowers.path}>Overhead Rain Showers</a>
                  <a className="category-pill" href={pages.handShowers.path}>Hand Showers</a>
                  <a className="category-pill" href={pages.healthFaucets.path}>Health Faucets</a>
                  <span className="category-pill">Basin & Bib Cock Faucets</span>
                </div>
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(114, 179, 216, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span style={{ fontSize: '0.85rem', color: '#72b3d8' }}>Aquahevan Bathroom Fittings</span>
                <a
                  className="btn-secondary"
                  style={{ padding: '0.55rem 1.2rem', fontSize: '0.85rem', borderColor: 'rgba(114, 179, 216, 0.35)' }}
                  href={pages.products.path}
                >
                  <span>View Aquahevan Line</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
            {/* Masterpiece Brand Card */}
            <div className="brand-card masterpiece">
              <div>
                <div className="brand-card-header">
                  <div className="brand-card-identity">
                    <span className="badge-gold">Brass Hardware</span>
                    <div className="brand-landscape-badge brand-card-badge">
                      <img src={masterpieceLogo} alt="Masterpiece official logo" width="385" height="161" />
                    </div>
                  </div>
                  <h3 className="brand-card-title text-gold-gradient">MASTERPIECE</h3>
                  <p style={{ color: '#ded3c4', fontSize: '0.95rem', fontWeight: '500' }}>
                    Brass Hardware &amp; Architectural Accents
                  </p>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Browse Masterpiece door handles, furniture hardware and bathroom accessories. Ask our Jamnagar team about options for your project.
                </p>

                <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '600' }}>
                  Core Collections:
                </div>
                <div className="brand-category-pills">
                  <a className="category-pill" href={pages.doorHandles.path}>Brass Door Handles</a>
                  <span className="category-pill">Cabinet Pulls & Knobs</span>
                  <span className="category-pill">Door Locks</span>
                  <span className="category-pill">Brass Bath Accessories</span>
                </div>
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(222, 211, 196, 0.18)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span style={{ fontSize: '0.85rem', color: '#ded3c4' }}>Masterpiece Brass Hardware</span>
                <button
                  className="btn-secondary"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => onOpenMasterpiece(event.currentTarget)}
                >
                  <Eye size={17} aria-hidden="true" />
                  <span>View Masterpiece Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR MANUFACTURING STRENGTHS */}
      <section className="section-spacing" style={{ background: 'rgba(13, 16, 23, 0.7)', borderTop: '1px solid var(--border-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
            <span className="badge-gold">Why Aquahevan Enterprise</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', marginTop: '0.75rem', marginBottom: '0.75rem' }}>
              Products &amp; Trade Inquiries
            </h2>
            <div className="gold-divider gold-divider-center"></div>
            <p style={{ color: 'var(--text-muted)' }}>
              Discuss product availability, trade requirements and retail inquiries with our Jamnagar team.
            </p>
          </div>

          <div className="strengths-grid">
            {strengths.map((item) => (
              <div key={item.id} className="strength-card">
                <div className="strength-icon-box">
                  {getStrengthIcon(item.icon)}
                </div>
                <h3 className="strength-title">{item.title}</h3>
                <p className="strength-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED SHOWCASE GALLERY */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="badge-gold">Curated Showcase</span>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.4rem)', marginTop: '0.5rem' }}>
                Featured Signature Designs
              </h2>
            </div>
            <a
              className="btn-secondary"
              href={pages.products.path}
            >
              <span>View All Products</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onInquire={onInquire}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. FACTORY DIRECT CTA BANNER */}
      <section style={{ padding: '5rem 0', background: 'radial-gradient(ellipse at center, rgba(222, 211, 196, 0.08) 0%, rgba(10, 12, 16, 0.8) 75%)', borderTop: '1.5px solid rgba(222, 211, 196, 0.2)', borderBottom: '1.5px solid rgba(222, 211, 196, 0.2)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="badge-gold" style={{ marginBottom: '1.25rem' }}>Direct Factory Supply</span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginBottom: '1.25rem' }}>
            Partner Directly with the <span className="text-gold-gradient">Manufacturer</span>
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#cbd5e1', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Are you an architect, interior designer, hardware wholesaler, or retail showroom owner? Connect directly with <strong>Vivek Akbari</strong> at our Jamnagar factory to ask about the catalog, bulk orders and retail purchases.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a
              className="btn-primary"
              href={pages.contact.path}
            >
              <span>Submit Dealership / Trade Inquiry</span>
              <ArrowRight size={16} />
            </a>

            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <span>Chat on WhatsApp ({companyInfo.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

