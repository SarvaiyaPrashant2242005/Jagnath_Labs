import React from 'react';
import { 
  Apple, 
  HeartHandshake, 
  Wind, 
  Sprout, 
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../servicesData';

const categoryIconMap = {
  Apple: <Apple size={28} />,
  HeartHandshake: <HeartHandshake size={28} />,
  Wind: <Wind size={28} />,
  Sprout: <Sprout size={28} />,
  Briefcase: <Briefcase size={28} />
};

export const ServicesView = ({ onAppointmentClick, onSelectCategory }) => {
  const handleCardClick = (catSlug) => {
    if (onSelectCategory) {
      onSelectCategory(catSlug);
    } else {
      window.location.hash = `#/services/${catSlug}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="jlt-services-wrapper">
      {/* 1. Header Banner */}
      <section className="jlt-sub-hero">
        <div className="jlt-container">
          <span className="jlt-section-badge" style={{ color: '#86efac' }}>OUR SERVICES OVERVIEW</span>
          <h1 className="jlt-sub-hero-title">Comprehensive Testing, Counseling & Consultancy Solutions</h1>
          <p className="jlt-sub-hero-desc">
            Explore our 5 core specialized divisions. Each division offers dedicated scientific infrastructure, certified methodology, and expert laboratory teams to fulfill regulatory and commercial quality benchmarks.
          </p>
        </div>
      </section>

      {/* 2. Five Main Categories Showcase Grid */}
      <section className="jlt-section" style={{ paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
        <div className="jlt-container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem auto' }}>
            <span style={{ 
              display: 'inline-block',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#047857',
              backgroundColor: '#ecfdf5',
              padding: '0.35rem 0.85rem',
              borderRadius: '9999px',
              marginBottom: '0.75rem'
            }}>
              5 Specialized Divisions
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem 0' }}>
              Choose a Dedicated Service Category
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
              Select any category below to view detailed testing parameters, approved analytical methods, sample guidelines, and regulatory frameworks.
            </p>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4rem',
            marginBottom: '4rem'
          }}>
            {SERVICE_CATEGORIES.map((cat, idx) => (
              <div 
                key={cat.id}
                onClick={() => handleCardClick(cat.slug)}
                style={{
                  display: 'flex',
                  flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '3rem',
                  cursor: 'pointer'
                }}
              >
                {/* Left Side: Rounded Image */}
                <div style={{
                  position: 'relative',
                  flex: '1 1 340px',
                  minHeight: '320px',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)'
                }}>
                  <img 
                    src={cat.image} 
                    alt={cat.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      minHeight: '320px',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.5s ease'
                    }}
                  />
                </div>

                {/* Right Side: Info & Capabilities */}
                <div style={{ flex: '1.2 1 380px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    alignSelf: 'flex-start',
                    backgroundColor: '#ecfdf5',
                    color: '#047857',
                    padding: '0.35rem 0.9rem',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '1rem'
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      {React.cloneElement(categoryIconMap[cat.iconName] || <Briefcase size={16} />, { size: 16 })}
                    </span>
                    <span>{cat.badge}</span>
                  </div>

                  <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.85rem 0', lineHeight: 1.25 }}>
                    {cat.title}
                  </h3>
                  <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.65, margin: '0 0 1.5rem 0' }}>
                    {cat.heroDescription}
                  </p>

                  <div style={{ 
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '1.25rem 1.5rem',
                    marginBottom: '1.25rem' 
                  }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', display: 'block', marginBottom: '0.75rem' }}>
                      Key Capabilities ({cat.services.length} Services):
                    </span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {cat.services.slice(0, 3).map((s) => (
                        <li key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.9rem', color: '#334155' }}>
                          <CheckCircle2 size={16} color="#66b834" />
                          <span>{s.name}</span>
                        </li>
                      ))}
                      {cat.services.length > 3 && (
                        <li style={{ fontSize: '0.85rem', color: '#047857', fontWeight: 600, paddingLeft: '1.5rem', marginTop: '0.15rem' }}>
                          + {cat.services.length - 3} more specialized services
                        </li>
                      )}
                    </ul>
                  </div>

                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#047857',
                    fontWeight: 700,
                    fontSize: '0.95rem'
                  }}>
                    <span>Explore Category Page</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Consultation CTA */}
          <div style={{
            background: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)',
            borderRadius: '24px',
            padding: '3rem 2.5rem',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: '0 20px 25px -5px rgba(4, 120, 87, 0.3)'
          }}>
            <Award size={40} color="#a7f3d0" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 0.75rem 0' }}>
              Need Custom Environmental, Food, or Industrial Testing?
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#d1fae5', maxWidth: '650px', margin: '0 0 2rem 0', lineHeight: 1.6 }}>
              Our analytical scientists and certified consultants work closely with industries, research institutions, and food businesses across India.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="jlt-btn-quote"
                style={{ backgroundColor: '#ffffff', color: '#064e3b', fontWeight: 700 }}
                onClick={onAppointmentClick}
              >
                <span>Request Laboratory Consultation</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesView;
