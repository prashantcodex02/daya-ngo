import { FileText, Download, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const reports = [
  {
    year: '2022-23',
    type: 'Annual Report',
    icon: '📊',
    description: 'Full annual report covering all DAYA activities, impact, and financials for 2022-23.',
    url: 'https://dayaindia.org/reports',
    color: 'var(--primary)',
  },
  {
    year: '2021-22',
    type: 'Annual Report',
    icon: '📋',
    description: 'Comprehensive report on programs, beneficiaries, and outreach for 2021-22.',
    url: 'https://dayaindia.org/reports',
    color: 'var(--secondary)',
  },
  {
    year: '2023',
    type: 'Audit Report',
    icon: '🔍',
    description: 'Financial audit report with full transparency on fund utilization.',
    url: 'https://dayaindia.org/reports',
    color: 'var(--accent-yellow)',
  },
  {
    year: '2022',
    type: 'Audit Report',
    icon: '📑',
    description: 'Independent audit of DAYA finances verifying responsible fund management.',
    url: 'https://dayaindia.org/reports',
    color: 'var(--accent-purple)',
  },
];

export default function Reports() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Transparency</span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Annual <span className="gradient-text">Reports</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 540, margin: '0 auto' }}>
            DAYA is committed to full transparency. View our annual reports and financial audits.
          </p>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 80, fontSize: 60, opacity: 0.1, animation: 'float 6s ease-in-out infinite' }}>📊</div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {reports.map((report, i) => (
              <motion.a
                key={i}
                href={report.url}
                target="_blank"
                rel="noreferrer"
                className="card"
                style={{ display: 'block', textDecoration: 'none', borderLeft: `4px solid ${report.color}` }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-lg)' }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 'var(--radius-md)',
                    background: `${report.color}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', flexShrink: 0,
                  }}>
                    {report.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{
                        fontFamily: 'var(--font-accent)', fontWeight: 800, fontSize: '0.75rem',
                        color: report.color, textTransform: 'uppercase', letterSpacing: '0.08em',
                      }}>
                        {report.type}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-accent)', fontWeight: 600 }}>
                        {report.year}
                      </span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                      {report.year} {report.type}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                      {report.description}
                    </p>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                      color: report.color, fontFamily: 'var(--font-accent)', fontWeight: 700, fontSize: '0.85rem',
                    }}>
                      <ExternalLink size={13} /> View Report
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          <div style={{
            marginTop: '3rem',
            background: 'var(--bg-cream)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📂</div>
            <h3 className="heading-sm mb-2">All Reports Available on Google Drive</h3>
            <p className="body-md mb-3">Our complete archive of annual reports and audit documents is maintained on Google Drive for easy public access.</p>
            <a href="https://dayaindia.org/reports" target="_blank" rel="noreferrer" className="btn btn-primary">
              <ExternalLink size={16} /> View All Reports
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
