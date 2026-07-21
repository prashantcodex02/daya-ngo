import { Heart, Mail, Phone, User, MessageSquare, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Support() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', amount: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>
            <Heart size={12} fill="currentColor" /> Change a Life
          </span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Support a <span className="gradient-text">Child</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 560, margin: '0 auto' }}>
            Become a sponsor and provide a child with education, meals, and healthcare in Odisha.
          </p>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 80, fontSize: 60, opacity: 0.12, animation: 'float 6s ease-in-out infinite' }}>👶</div>
        <div style={{ position: 'absolute', bottom: 20, left: 80, fontSize: 50, opacity: 0.1, animation: 'floatRotate 5s ease-in-out infinite' }}>🌸</div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem', alignItems: 'start' }}>
            {/* Info */}
            <div>
              <div className="section-label">What Your Support Provides</div>
              <h2 className="heading-lg mb-3">
                Make a <span className="gradient-text">Real Impact</span>
              </h2>
              <p className="body-lg mb-4">
                Your monthly sponsorship transforms a child's life — giving them access to quality
                education, nutritious meals, healthcare, and a safe learning environment.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { icon: '📚', title: 'Quality Education', desc: "Personalized learning with DAYA's bridge curriculum" },
                  { icon: '🥗', title: 'Daily Nutrition', desc: 'Breakfast programs to fuel learning and growth' },
                  { icon: '🏥', title: 'Healthcare Access', desc: 'Health screenings and medical support' },
                  { icon: '❤️', title: 'Safe Environment', desc: 'A safe, nurturing space while parents work' },
                ].map(item => (
                  <div key={item.title} style={{
                    display: 'flex', gap: '1rem', alignItems: 'flex-start',
                    padding: '1rem 1.25rem',
                    background: 'var(--white)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-sm)',
                  }}>
                    <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                background: 'linear-gradient(135deg, var(--primary-pale), var(--secondary-pale))',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
              }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  📬 Contact Us Directly
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <a href="tel:+917992700541" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-body)', fontSize: '0.9rem' }}>
                    <Phone size={14} color="var(--primary)" /> (+91) 7992700541
                  </a>
                  <a href="mailto:daya@dayaindia.org" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-body)', fontSize: '0.9rem' }}>
                    <Mail size={14} color="var(--secondary)" /> daya@dayaindia.org
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="card" style={{ padding: '2.5rem' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <CheckCircle size={60} color="var(--secondary)" style={{ margin: '0 auto 1rem' }} />
                  <h3 className="heading-md mb-2" style={{ color: 'var(--secondary)' }}>Thank You! 🎉</h3>
                  <p className="body-md">
                    We've received your interest in supporting a child. Our team will contact you within 48 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn-outline"
                    style={{ marginTop: '1.5rem' }}
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="heading-md mb-1">Express Your Interest</h3>
                  <p className="body-sm mb-3">Fill out this form and we'll get in touch.</p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { id: 'name', label: 'Full Name *', type: 'text', placeholder: 'Your full name', icon: User },
                      { id: 'email', label: 'Email Address *', type: 'email', placeholder: 'your@email.com', icon: Mail },
                      { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', icon: Phone },
                    ].map(field => (
                      <div key={field.id}>
                        <label style={{
                          display: 'block', fontFamily: 'var(--font-accent)', fontWeight: 700,
                          fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-dark)',
                        }}>
                          {field.label}
                        </label>
                        <div style={{ position: 'relative' }}>
                          <field.icon size={15} style={{
                            position: 'absolute', left: '0.85rem', top: '50%',
                            transform: 'translateY(-50%)', color: 'var(--text-muted)',
                          }} />
                          <input
                            type={field.type}
                            required={field.label.includes('*')}
                            placeholder={field.placeholder}
                            value={form[field.id]}
                            onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                            style={{
                              width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.25rem',
                              border: '2px solid var(--border)', borderRadius: 'var(--radius-md)',
                              fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                              color: 'var(--text-dark)', background: 'var(--bg-light)',
                              outline: 'none', transition: 'border-color 0.2s',
                            }}
                            onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                          />
                        </div>
                      </div>
                    ))}

                    {/* Amount */}
                    <div>
                      <label style={{ display: 'block', fontFamily: 'var(--font-accent)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                        Monthly Contribution (₹)
                      </label>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        {['500', '1000', '2000', 'Custom'].map(amt => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setForm(f => ({ ...f, amount: amt }))}
                            style={{
                              padding: '0.4rem 1rem',
                              borderRadius: 'var(--radius-full)',
                              border: `2px solid ${form.amount === amt ? 'var(--primary)' : 'var(--border)'}`,
                              background: form.amount === amt ? 'var(--primary-pale)' : 'var(--bg-light)',
                              color: form.amount === amt ? 'var(--primary)' : 'var(--text-body)',
                              fontFamily: 'var(--font-accent)', fontWeight: 700, fontSize: '0.85rem',
                              cursor: 'pointer',
                            }}
                          >
                            {amt === 'Custom' ? amt : `₹${amt}`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={{ display: 'block', fontFamily: 'var(--font-accent)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-dark)' }}>
                        Message (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Any questions or special requests..."
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        style={{
                          width: '100%', padding: '0.75rem',
                          border: '2px solid var(--border)', borderRadius: 'var(--radius-md)',
                          fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                          color: 'var(--text-dark)', background: 'var(--bg-light)',
                          outline: 'none', resize: 'vertical',
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem', fontSize: '1rem' }}>
                      <Heart size={16} fill="currentColor" />
                      Submit My Interest
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

