import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart, Users, BookOpen, Activity, Star, ChevronRight, Play } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import { keyMissions, projects, partners, siteInfo } from '../data/content';
import RevealText from '../components/RevealText';

gsap.registerPlugin(ScrollTrigger);

/* ── Framer Motion Variants ─────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  const heroRef = useRef(null);
  const missionsRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    // Hero entrance
    const ctx = gsap.context(() => {
      gsap.from('.hero__eyebrow', { y: 30, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });
      
      // 1. Title Reveal
      gsap.fromTo('.hero__title .reveal-line', 
        { y: '120%' }, 
        { y: '0%', duration: 1.2, stagger: 0.2, delay: 0.2, ease: 'power4.out' }
      );
      
      // 2. Underline Sweep
      gsap.to('.hero__underline', { 
        scaleX: 1, duration: 0.8, delay: 1.2, ease: 'power3.out' 
      });
      
      // 3. Paragraph Reveal
      gsap.fromTo('.hero__description .reveal-line', 
        { y: '120%' }, 
        { y: '0%', duration: 1.2, stagger: 0.15, delay: 1.8, ease: 'power4.out' }
      );
      
      // 4. Buttons and Stats
      gsap.from('.hero__actions', { y: 30, opacity: 0, duration: 0.7, delay: 2.4, ease: 'power3.out' });
      gsap.from('.hero__stats', { y: 20, opacity: 0, duration: 0.6, delay: 2.8, ease: 'power3.out' });
      
      gsap.from('.hero__image-main', { x: 60, opacity: 0, duration: 0.9, delay: 0.4, ease: 'power3.out' });
      gsap.from('.hero__floating-card', { scale: 0, opacity: 0, duration: 0.5, delay: 0.9, ease: 'back.out(2)', stagger: 0.15 });

      // Mission cards scroll reveal
      gsap.fromTo('.mission-card',
        { y: 60, opacity: 0 },
        {
          scrollTrigger: { trigger: '.mission-section', start: 'top 75%' },
          y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        }
      );

      // Stats section
      gsap.fromTo('.stat-card',
        { scale: 0.85, opacity: 0 },
        {
          scrollTrigger: { trigger: '.stats-section', start: 'top 80%' },
          scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)',
        }
      );

      // Project cards
      gsap.fromTo('.project-card',
        { y: 60, opacity: 0 },
        {
          scrollTrigger: { trigger: '.projects-section', start: 'top 75%' },
          y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        }
      );

      // Partners
      gsap.fromTo('.partners-section .section-label',
        { y: 20, opacity: 0 },
        {
          scrollTrigger: { trigger: '.partners-section', start: 'top 85%' },
          y: 0, opacity: 1, duration: 0.5, ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="hero">
        {/* Decorations */}
        <div className="hero__decoration hero__circle-1" />
        <div className="hero__decoration hero__circle-2" />
        <div className="hero__decoration" style={{ top: '20%', left: '8%', fontSize: 60, opacity: 0.08, animation: 'floatRotate 7s ease-in-out infinite' }}>⭐</div>
        <div className="hero__decoration" style={{ top: '60%', right: '5%', fontSize: 40, opacity: 0.1, animation: 'float 5s ease-in-out infinite 1s' }}>🎈</div>
        <div className="hero__decoration" style={{ bottom: '15%', left: '15%', fontSize: 50, opacity: 0.08, animation: 'floatRotate 6s ease-in-out infinite 2s' }}>📚</div>

        <div className="container">
          <div className="hero__content">
            {/* Text */}
            <div className="hero__text">
              <div className="hero__eyebrow">
                <Heart size={14} fill="currentColor" />
                Non-profit · Est. 1996 · Odisha, India
              </div>

              <h1 className="hero__title">
                <div style={{ overflow: 'hidden' }}><div className="reveal-line">Nurturing Young</div></div>
                <div style={{ overflow: 'hidden' }}><div className="reveal-line">Minds For A</div></div>
                <div style={{ overflow: 'hidden' }}>
                  <div className="reveal-line" style={{ display: 'inline-block', position: 'relative' }}>
                    <span>Bright Future</span>
                    <div className="hero__underline" style={{ 
                      position: 'absolute', bottom: 8, left: 0, width: '100%', height: 6, 
                      background: 'var(--accent-yellow)', borderRadius: 3, transformOrigin: 'left',
                      transform: 'scaleX(0)', zIndex: -1, opacity: 0.7
                    }} />
                  </div>
                </div>
              </h1>

              <div className="hero__description" style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '2rem' }}>
                <div style={{ overflow: 'hidden', paddingBottom: '0.2rem' }}><div className="reveal-line">DAYA means <strong>"Compassion"</strong>. We work for the poorest of the poor</div></div>
                <div style={{ overflow: 'hidden', paddingBottom: '0.2rem' }}><div className="reveal-line">in Odisha — providing education, healthcare, and empowerment to children</div></div>
                <div style={{ overflow: 'hidden', paddingBottom: '0.2rem' }}><div className="reveal-line">and women since 1996.</div></div>
              </div>

              <div className="hero__actions">
                <Link to="/donate" className="btn btn-primary" style={{ fontSize: '1rem' }}>
                  <Heart size={16} fill="currentColor" />
                  Donate Now
                </Link>
                <Link to="/about" className="btn btn-outline">
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="hero__stats">
                <div className="hero__stat">
                  <div className="hero__stat-number">28+</div>
                  <div className="hero__stat-label">Years Active</div>
                </div>
                <div className="hero__stat">
                  <div className="hero__stat-number">5</div>
                  <div className="hero__stat-label">Centers</div>
                </div>
                <div className="hero__stat">
                  <div className="hero__stat-number">100+</div>
                  <div className="hero__stat-label">Kids Helped</div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="hero__visual">
              {/* Main image */}
              <div className="hero__image-main">
                <img
                  src="https://dayaindia.org/wp-content/uploads/2021/07/WhatsApp-Image-2021-02-04-at-10.12.55-AM-1200x576.jpeg"
                  alt="DAYA children learning"
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(255,107,53,0.2) 0%, transparent 60%)',
                }} />
              </div>

              {/* Floating cards */}
              <div className="hero__floating-card hero__floating-card--1">
                <div className="floating-card__icon">🎓</div>
                <div className="floating-card__label">Children Learning</div>
                <div className="floating-card__value">100+ kids</div>
              </div>

              <div className="hero__floating-card hero__floating-card--2">
                <div className="floating-card__icon">📍</div>
                <div className="floating-card__label">Active Centers</div>
                <div className="floating-card__value">5 Locations</div>
              </div>

              <div className="hero__floating-card hero__floating-card--3">
                <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="var(--accent-yellow)" color="var(--accent-yellow)" />
                  ))}
                </div>
                <div className="floating-card__label">Community Impact</div>
                <div className="floating-card__value">Odisha, India</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────── */}
      <section className="mission-section">
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center' }}>Our Mission</div>
            <RevealText as="h2" className="heading-lg">
              What We <span className="gradient-text">Stand For</span>
            </RevealText>
            <RevealText className="body-lg" style={{ maxWidth: 560, margin: '1rem auto 0' }}>
              Three pillars guide everything DAYA does — to ensure every child lives the life they deserve.
            </RevealText>
          </div>

          <div className="grid-3 mt-4">
            {keyMissions.map((m, i) => (
              <div key={m.id} className={`mission-card mission-card--${m.id}`}>
                <div className={`mission-card__icon mission-card__icon--${m.id}`}>
                  <span style={{ fontSize: '2rem' }}>{m.icon}</span>
                </div>
                <RevealText as="h3" className="mission-card__title">{m.title}</RevealText>
                <RevealText className="body-md">{m.description}</RevealText>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact Stats ─────────────────────────────── */}
      <section className="stats-section">
        {/* Decorative dots */}
        <div style={{ position: 'absolute', top: 20, left: 60, opacity: 0.2, fontSize: 40 }}>✨</div>
        <div style={{ position: 'absolute', bottom: 20, right: 80, opacity: 0.2, fontSize: 40 }}>🌟</div>

        <div className="container relative">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center', color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ background: 'rgba(255,255,255,0.3)', width: 28, height: 3, borderRadius: 2 }} />
              Our Impact
            </div>
            <RevealText as="h2" className="heading-lg" style={{ color: 'var(--white)' }}>
              Compassion in Numbers
            </RevealText>
            <RevealText className="body-lg" style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 500, margin: '1rem auto 0' }}>
              Over two decades of relentless effort to uplift the marginalized communities in Odisha.
            </RevealText>
          </div>

          <div className="grid-4">
            {[
              { icon: '📅', number: 28, suffix: '+', label: 'Years of Service' },
              { icon: '🏫', number: 5, suffix: '', label: 'Dev Centers' },
              { icon: '👶', number: 100, suffix: '+', label: 'Children Served' },
              { icon: '🤝', number: 6, suffix: '+', label: 'Partner Orgs' },
            ].map((stat, i) => (
              <div key={i} className="stat-card">
                <div style={{ fontSize: 2.5 + 'rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                <div className="stat-card__number">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="stat-card__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ─────────────────────────────────── */}
      <section className="section projects-section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="flex-between mb-4" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-label">Our Projects</div>
              <h2 className="heading-lg">
                Changing Lives<br />
                <span className="gradient-text">One Child at a Time</span>
              </h2>
            </div>
            <Link to="/projects" className="btn btn-outline">
              All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-card__image-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-card__image"
                  />
                  <div className="project-card__badge">{project.subtitle}</div>
                </div>
                <div className="project-card__body">
                  <div
                    className="project-card__icon"
                    style={{ background: project.bgColor }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{project.icon}</span>
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>
                  <Link
                    to={`/projects/${project.id}`}
                    className="project-card__link"
                    style={{ color: project.color }}
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Video ─────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-cream)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="section-label">About DAYA</div>
              <RevealText as="h2" className="heading-lg mb-3">
                Compassion Drives
                <br />
                <span className="gradient-text-teal">Every Action</span>
              </RevealText>
              <RevealText className="body-lg mb-3" style={{ color: 'var(--text-body)' }}>
                "DAYA" (Destitute Aged and Young Association), founded in 1996, is a voluntary
                non-profit making child & women-focused organization. DAYA means "compassion" in Hindi.
              </RevealText>
              <RevealText className="body-md mb-4">
                We work in Odisha using a satellite operational structure, with our head office
                implementing projects through small centers in the field — giving us better
                community connection and enabling us to work closely with the communities we serve.
              </RevealText>
              <div className="highlight-list mb-4">
                {['Evidence-based high-quality interventions', 'Research-monitored for greater impact', 'Supports government initiatives', 'Bridges gaps for the most disadvantaged'].map(h => (
                  <div key={h} className="highlight-item">{h}</div>
                ))}
              </div>
              <Link to="/about" className="btn btn-secondary">
                Our Story <ArrowRight size={16} />
              </Link>
            </div>

            <div>
              <div className="video-container">
                <iframe
                  src={siteInfo.youtubeEmbed}
                  title="DAYA India Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {/* Video caption */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                marginTop: '1rem', padding: '0.75rem 1rem',
                background: 'var(--white)', borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'var(--primary-pale)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Play size={16} color="var(--primary)" fill="var(--primary)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-accent)', color: 'var(--text-dark)' }}>
                    Watch Our Story
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Learn more about what DAYA does in Odisha
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners ─────────────────────────────────── */}
      <section className="partners-section section">
        <div className="container text-center mb-4">
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Partners</div>
          <h2 className="heading-lg">
            Organizations That <span className="gradient-text">Trust Us</span>
          </h2>
        </div>

        <div className="partners-marquee">
          <div className="partners-marquee__track">
            {[...partners, ...partners].map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noreferrer" className="partner-logo" title={p.name}>
                <img src={p.logo} alt={p.name} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donate CTA ───────────────────────────────── */}
      <section className="donate-section">
        <div className="container">
          <div className="text-center mb-4">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(255,107,53,0.1)', color: 'var(--primary)',
              padding: '0.35rem 1rem', borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem', fontWeight: 800, fontFamily: 'var(--font-accent)',
              letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
            }}>
              ❤️ Support Our Cause
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>
              Every Rupee Makes a<br />
              <span style={{ color: 'var(--primary)' }}>Real Difference</span>
            </h2>
            <p style={{ color: 'rgba(0,0,0,0.6)', fontSize: '1.05rem', maxWidth: 520, margin: '0 auto 2.5rem', fontWeight: 500 }}>
              Your contribution directly funds children's education, health screening, nutrition programs,
              and the dedicated volunteers who make it all possible.
            </p>
          </div>

          <div className="grid-2">
            {/* International */}
            <div className="donate-card">
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌍</div>
              <div className="donate-card__title">International Donation</div>
              <div className="donate-card__subtitle">Wire transfer via SWIFT/BIC</div>
              <div className="donate-detail">
                {[
                  { label: 'Bank', value: 'State Bank of India' },
                  { label: 'Account Name', value: 'DAYA' },
                  { label: 'SWIFT Code', value: 'SBININBB104' },
                  { label: 'Branch', value: 'Khandagiri, Bhubaneswar' },
                ].map(d => (
                  <div key={d.label} className="donate-detail-item">
                    <div>
                      <div className="donate-detail-label">{d.label}</div>
                      <div className="donate-detail-value">{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* India */}
            <div className="donate-card">
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🇮🇳</div>
              <div className="donate-card__title">Indian Donation (INR)</div>
              <div className="donate-card__subtitle">Axis Bank direct transfer</div>
              <div className="donate-detail">
                {[
                  { label: 'Bank', value: 'Axis Bank' },
                  { label: 'Account Name', value: 'DAYA' },
                  { label: 'Note', value: 'Contact us for account details' },
                  { label: 'Tax Benefit', value: '80G Tax Exemption Available' },
                ].map(d => (
                  <div key={d.label} className="donate-detail-item">
                    <div>
                      <div className="donate-detail-label">{d.label}</div>
                      <div className="donate-detail-value">{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/support"
                className="btn btn-primary"
                style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}
              >
                <Heart size={16} fill="currentColor" />
                Sponsor a Child
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
