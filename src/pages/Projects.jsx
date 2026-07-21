import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/content';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RevealText from '../components/RevealText';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header text animation
      gsap.fromTo('.page-header .badge, .page-header h1',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, delay: 0.2, ease: 'power3.out' }
      );

      // Projects scroll reveal
      gsap.utils.toArray('.project-reveal').forEach((el) => {
        gsap.fromTo(el,
          { y: 60, opacity: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 85%' },
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>What We Do</span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Our <span className="gradient-text">Projects</span>
          </h1>
          <RevealText className="body-lg" style={{ maxWidth: 560, margin: '0 auto' }}>
            Three core programs — delivering education, healthcare and nutrition to underprivileged children in Odisha.
          </RevealText>
        </div>
        <div style={{ position: 'absolute', top: 30, right: 100, fontSize: 60, opacity: 0.1, animation: 'float 5s ease-in-out infinite' }}>🏫</div>
        <div style={{ position: 'absolute', bottom: 30, left: 80, fontSize: 50, opacity: 0.1, animation: 'floatRotate 6s ease-in-out infinite' }}>📚</div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            {projects.map((project, i) => (
              <div
                key={project.id}
                className="project-reveal"
              >
                <div className="grid-2" style={{
                  gap: '4rem', alignItems: 'center',
                  direction: i % 2 === 1 ? 'rtl' : 'ltr',
                }}>
                  <div style={{ direction: 'ltr' }}>
                    <div
                      style={{
                        borderRadius: 'var(--radius-xl)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-lg)',
                        position: 'relative',
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{ width: '100%', height: 350, objectFit: 'cover' }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: '1rem', left: '1rem',
                        background: 'rgba(255,255,255,0.95)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.5rem 1rem',
                        backdropFilter: 'blur(10px)',
                        fontFamily: 'var(--font-accent)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        color: project.color,
                      }}>
                        {project.icon} {project.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ direction: 'ltr' }}>
                    <div className="section-label">{project.subtitle}</div>
                    <h2 className="heading-lg mb-3" style={{ borderBottom: `4px solid ${project.color}`, paddingBottom: '0.75rem' }}>
                      {project.title}
                    </h2>
                    <p className="body-lg mb-3">{project.fullDescription}</p>

                    {project.highlights && (
                      <div className="highlight-list mb-4">
                        {project.highlights.map(h => (
                          <div
                            key={h}
                            className="highlight-item"
                            style={{ borderLeft: `3px solid ${project.color}` }}
                          >
                            {h}
                          </div>
                        ))}
                      </div>
                    )}

                    <Link
                      to={`/projects/${project.id}`}
                      className="btn btn-primary"
                      style={{ background: project.color, boxShadow: `0 6px 20px ${project.color}50` }}
                    >
                      Explore {project.title} <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
