import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { aboutContent, team } from '../data/content';
import RevealText from '../components/RevealText';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-header h1, .page-header p, .page-header .badge', {
        y: 40, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.2, ease: 'power3.out',
      });
      gsap.fromTo('.about-image',
        { x: -60, opacity: 0 },
        {
          scrollTrigger: { trigger: '.about-image', start: 'top 80%' },
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        }
      );
      gsap.fromTo('.about-text-block',
        { x: 60, opacity: 0 },
        {
          scrollTrigger: { trigger: '.about-text-block', start: 'top 80%' },
          x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        }
      );
      gsap.fromTo('.team-card',
        { y: 50, opacity: 0 },
        {
          scrollTrigger: { trigger: '.team-card', start: 'top 80%' },
          y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.5)',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
            Est. 1996
          </span>
          <RevealText as="h1" className="heading-xl" style={{ marginBottom: '1rem' }}>
            About <span className="gradient-text">DAYA</span>
          </RevealText>
          <RevealText className="body-lg" style={{ maxWidth: 560, margin: '0 auto' }}>
            A Non-profit organization in Odisha dedicated to compassion-driven education,
            healthcare and women empowerment.
          </RevealText>
        </div>
        {/* Decorative */}
        <div style={{ position: 'absolute', top: 20, right: 80, fontSize: 60, opacity: 0.12, animation: 'float 6s ease-in-out infinite' }}>🌸</div>
        <div style={{ position: 'absolute', bottom: 20, left: 80, fontSize: 50, opacity: 0.12, animation: 'float 5s ease-in-out infinite 1s' }}>⭐</div>
      </div>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'start' }}>
            <div className="about-image">
              <img
                src="https://dayaindia.org/wp-content/uploads/2021/07/WhatsApp-Image-2021-02-04-at-10.12.55-AM-1200x576.jpeg"
                alt="DAYA team in field"
              />
            </div>

            <div className="about-text-block">
              <div className="section-label">Who We Are</div>
              <RevealText as="h2" className="heading-lg mb-3">
                DAYA means <span className="gradient-text">"Compassion"</span>
              </RevealText>
              <RevealText className="body-lg mb-3">{aboutContent.headline}</RevealText>
              <RevealText className="body-md mb-3">{aboutContent.description}</RevealText>

              <div style={{
                background: 'linear-gradient(135deg, var(--primary-pale), var(--secondary-pale))',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                marginBottom: '1.5rem',
                borderLeft: '4px solid var(--primary)',
              }}>
                <h3 className="heading-sm mb-2">Key Mission</h3>
                <div className="highlight-list">
                  <div className="highlight-item">Provide access to education to unprivileged children</div>
                  <div className="highlight-item">Provide access to health care to unprivileged children</div>
                  <div className="highlight-item">Women empowerment through skill training</div>
                </div>
              </div>

              <div style={{
                display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
                marginBottom: '1.5rem',
              }}>
                {['Societies Act', '12A Registered', 'FCRA Approved'].map(tag => (
                  <span key={tag} className="badge badge-secondary">{tag}</span>
                ))}
              </div>

              <Link to="/projects" className="btn btn-primary">
                Our Projects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section className="section" style={{ background: 'var(--bg-cream)' }}>
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center' }}>Our Approach</div>
            <h2 className="heading-lg">How We <span className="gradient-text-teal">Operate</span></h2>
          </div>

          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <RevealText className="body-lg mb-3">{aboutContent.method}</RevealText>
              <RevealText className="body-md mb-3">{aboutContent.belief}</RevealText>

              {/* Locations */}
              <div style={{ marginTop: '1.5rem' }}>
                <h3 className="heading-sm mb-2">Our Locations</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {['Khandagiri', 'Badapada (×2)', 'Janla', 'Sundarpur'].map(loc => (
                    <span
                      key={loc}
                      style={{
                        background: 'var(--white)',
                        border: '2px solid var(--border)',
                        borderRadius: 'var(--radius-full)',
                        padding: '0.35rem 1rem',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-accent)',
                        color: 'var(--text-dark)',
                        display: 'flex', alignItems: 'center', gap: '0.4rem',
                      }}
                    >
                      📍 {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { icon: '🎓', title: 'Education', desc: 'Bridge learning gaps with custom curriculum' },
                { icon: '🥗', title: 'Nutrition', desc: 'Breakfast programs for malnourished children' },
                { icon: '🏥', title: 'Healthcare', desc: 'Screening camps in rural & urban slums' },
                { icon: '💪', title: 'Empowerment', desc: 'Skill training for women' },
              ].map(item => (
                <div key={item.title} className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-label" style={{ justifyContent: 'center' }}>Leadership</div>
            <h2 className="heading-lg">Meet Our <span className="gradient-text">Team</span></h2>
          </div>

          {team.map(member => (
            <div key={member.id} className="team-card">
              <div className="team-card__photo">
                <img src={member.photo} alt={member.name} />
              </div>
              <div className="team-card__info">
                <div className="team-card__role">👩‍⚕️ {member.role}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__bio">{member.bio}</p>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                  {['Medical Doctor', 'Public Health Nutrition', 'Evidence-based Health', 'Oslo, Norway'].map(tag => (
                    <span key={tag} className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
