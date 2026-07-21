import { motion } from 'framer-motion';
import { partners } from '../data/content';
import { ExternalLink } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

export default function Partners() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Collaborators</span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Our <span className="gradient-text-teal">Partners</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 540, margin: '0 auto' }}>
            Together with trusted organizations, we amplify our impact for children and communities in Odisha.
          </p>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 80, fontSize: 60, opacity: 0.1, animation: 'float 6s ease-in-out infinite' }}>🤝</div>
      </div>

      <section className="section">
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center' }}>Working Together</div>
            <h2 className="heading-lg">Organizations That Trust DAYA</h2>
          </div>

          <div className="grid-3 partners-grid">
            {partners.map((partner, i) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="card partner-card"
                style={{ textAlign: 'center', textDecoration: 'none', display: 'block', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(255,107,53,0.2)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
              >
                <div style={{
                  height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem', background: 'var(--bg-light)',
                  borderRadius: 'var(--radius-md)', padding: '1rem',
                }}>
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    style={{ maxHeight: 70, maxWidth: 130, objectFit: 'contain' }}
                  />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  {partner.name}
                </h3>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                  color: 'var(--secondary)', fontFamily: 'var(--font-accent)',
                  fontWeight: 700, fontSize: '0.8rem',
                }}>
                  Visit <ExternalLink size={12} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--bg-cream)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
          <h2 className="heading-lg mb-3">Become a Partner</h2>
          <p className="body-lg mb-4">
            Interested in partnering with DAYA to improve lives in Odisha?
            Reach out to explore collaboration opportunities.
          </p>
          <a
            href="mailto:daya@dayaindia.org"
            className="btn btn-primary"
          >
            Contact Us to Partner
          </a>
        </div>
      </section>
    </div>
  );
}
