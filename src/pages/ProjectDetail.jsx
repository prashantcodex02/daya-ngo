import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { projects } from '../data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] } }),
};

function ProjectDetail({ projectId }) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return null;

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: project.bgColor,
        padding: '8rem 0 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 400, height: 400, borderRadius: '50%',
          background: `radial-gradient(circle, ${project.color}20 0%, transparent 70%)`,
        }} />
        <div className="container">
          <Link to="/projects" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            color: project.color, fontFamily: 'var(--font-accent)', fontWeight: 700,
            fontSize: '0.9rem', marginBottom: '1.5rem',
          }}>
            <ArrowLeft size={16} /> Back to Projects
          </Link>

          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <span className="badge" style={{ background: `${project.color}20`, color: project.color, marginBottom: '1rem' }}>
                {project.icon} {project.subtitle}
              </span>
              <h1 className="heading-xl mb-3">{project.title}</h1>
              <p className="body-lg">{project.fullDescription}</p>
            </div>
            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src={project.heroImage} alt={project.title} style={{ width: '100%', height: 320, objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
            <div>
              <div className="section-label">Key Highlights</div>
              <h2 className="heading-lg mb-3">What We Offer</h2>
              {project.highlights && (
                <div className="highlight-list">
                  {project.highlights.map(h => (
                    <div key={h} className="highlight-item" style={{ borderLeft: `3px solid ${project.color}` }}>
                      {h}
                    </div>
                  ))}
                </div>
              )}

              <div style={{ marginTop: '2rem' }}>
                <Link to="/donate" className="btn btn-primary" style={{ background: project.color, boxShadow: `0 6px 20px ${project.color}50`, marginRight: '1rem' }}>
                  <Heart size={16} fill="currentColor" /> Donate to this Project
                </Link>
              </div>
            </div>

            {/* Centers (only for dev center) */}
            {project.centers && (
              <div>
                <div className="section-label">Our Centers</div>
                <h2 className="heading-lg mb-3">Where We Work</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {project.centers.map(center => (
                    <motion.div
                      key={center.name}
                      className="center-card"
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <img src={center.image} alt={center.name} className="center-card__image" />
                      <div className="center-card__body">
                        <div className="center-card__title">📍 {center.name}</div>
                        <p className="body-sm" style={{ lineHeight: 1.7, color: 'var(--text-body)' }}>
                          {center.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* For other projects, show a CTA */}
            {!project.centers && (
              <div style={{
                background: 'linear-gradient(145deg, var(--bg-cream), var(--bg-light))',
                borderRadius: 'var(--radius-xl)',
                padding: '2.5rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{project.icon}</div>
                <h3 className="heading-sm mb-2">Want to Get Involved?</h3>
                <p className="body-md mb-3">
                  Your support directly funds {project.title.toLowerCase()} initiatives in Odisha.
                </p>
                <Link to="/support" className="btn btn-primary" style={{ background: project.color, justifyContent: 'center' }}>
                  Sponsor a Child
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PlaySchool() {
  return <ProjectDetail projectId="play-school" />;
}

export function DevelopmentCenter() {
  return <ProjectDetail projectId="development-center" />;
}

export function Health() {
  return <ProjectDetail projectId="health" />;
}

