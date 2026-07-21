import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Download, FileText, ExternalLink } from 'lucide-react';
import { donationInfo, siteInfo } from '../data/content';
import RevealText from '../components/RevealText';

export default function Donate() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
            <Heart size={12} fill="currentColor" /> Make a Difference
          </span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Donate to <span className="gradient-text">DAYA</span>
          </h1>
          <RevealText className="body-lg" style={{ maxWidth: 560, margin: '0 auto' }}>
            Your generosity directly funds education, healthcare, and nutrition for underprivileged
            children in Odisha.
          </RevealText>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 80, fontSize: 60, opacity: 0.12, animation: 'float 5s ease-in-out infinite' }}>❤️</div>
        <div style={{ position: 'absolute', bottom: 20, left: 80, fontSize: 50, opacity: 0.1, animation: 'floatRotate 7s ease-in-out infinite' }}>🌟</div>
      </div>

      {/* Impact First */}
      <section className="stats-section">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="heading-lg" style={{ color: 'var(--white)' }}>Your Donation at Work</h2>
          </div>
          <div className="grid-3">
            {[
              { icon: '📚', label: 'Funds 1 month of tuition for a child' },
              { icon: '🥗', label: 'Provides 30 breakfast meals for malnourished kids' },
              { icon: '🏥', label: 'Supports a health screening camp' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="stat-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <div style={{ color: 'var(--white)', fontFamily: 'var(--font-accent)', fontWeight: 600, lineHeight: 1.5 }}>
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center' }}>How to Donate</div>
            <h2 className="heading-lg">Simple Ways to <span className="gradient-text">Give</span></h2>
          </div>

          <div className="grid-2" style={{ gap: '2rem', maxWidth: 900, margin: '0 auto' }}>
            {/* International */}
            <motion.div
              className="card"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ border: '2px solid var(--primary-pale)' }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🌍</div>
              <h3 className="heading-sm mb-2">International Donation</h3>
              <p className="body-sm mb-3">Wire transfer via SWIFT/BIC from any country</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { label: 'Bank', value: 'State Bank of India' },
                  { label: 'Account Name', value: 'DAYA' },
                  { label: 'SWIFT Code', value: 'SBININBB104' },
                  { label: 'Branch', value: 'Khandagiri, Bhubaneswar' },
                ].map(d => (
                  <div key={d.label} style={{
                    display: 'flex', justifyContent: 'space-between',
                    padding: '0.6rem 0.75rem',
                    background: 'var(--bg-light)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem',
                  }}>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{d.label}</span>
                    <span style={{ color: 'var(--text-dark)', fontWeight: 700 }}>{d.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Domestic */}
            <motion.div
              className="card"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ border: '2px solid var(--secondary-pale)' }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🇮🇳</div>
              <h3 className="heading-sm mb-2">Indian Donation (INR)</h3>
              <p className="body-sm mb-3">Axis Bank transfer — includes 80G tax exemption</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  { label: 'Bank', value: 'Axis Bank' },
                  { label: 'Account Name', value: 'DAYA' },
                  { label: 'Tax Benefit', value: '80G Exemption' },
                ].map(d => (
                  <div key={d.label} style={{
                    display: 'flex', justifyContent: 'space-between',
                    padding: '0.6rem 0.75rem',
                    background: 'var(--bg-light)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem',
                  }}>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{d.label}</span>
                    <span style={{ color: 'var(--text-dark)', fontWeight: 700 }}>{d.value}</span>
                  </div>
                ))}
              </div>

              <a
                href={`mailto:${siteInfo.email}?subject=Donation Inquiry`}
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Contact for Account Details
              </a>
            </motion.div>
          </div>

          {/* Support a Child CTA */}
          <div style={{
            marginTop: '3rem',
            background: 'linear-gradient(135deg, var(--primary) 0%, #FF4088 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '3rem',
            textAlign: 'center',
            maxWidth: 700,
            margin: '3rem auto 0',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👶</div>
            <h3 className="heading-md" style={{ color: 'var(--white)', marginBottom: '0.75rem' }}>
              Want to Sponsor a Child?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem', fontSize: '1rem' }}>
              Your monthly sponsorship provides a child with education, meals, and healthcare — transforming their future.
            </p>
            <Link to="/support" className="btn btn-white">
              <Heart size={16} color="var(--primary)" fill="var(--primary)" />
              Support a Child
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

