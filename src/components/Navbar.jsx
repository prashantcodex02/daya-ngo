import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Menu, Heart } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Projects',
    to: '/projects',
    children: [
      { label: '🎨 Play School', to: '/projects/play-school' },
      { label: '🏫 Dev Center', to: '/projects/development-center' },
      { label: '🩺 Health', to: '/projects/health' },
    ],
  },
  { label: 'Partners', to: '/partners' },
  { label: 'Reports', to: '/reports' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar__inner">
            {/* Logo */}
            <Link to="/" className="navbar__logo">
              <div className="navbar__logo-icon">🌟</div>
              <div>
                <div className="navbar__logo-text">
                  <span>DAYA</span>
                </div>
                <div className="navbar__logo-sub">A Non-profit in Odisha</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="navbar__nav">
              {navItems.map((item) =>
                item.children ? (
                  <div className="nav-dropdown" key={item.label}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      {item.label}
                      <ChevronDown size={14} style={{ marginLeft: 3, display: 'inline' }} />
                    </NavLink>
                    <div className="nav-dropdown__menu">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="nav-dropdown__item"
                        >
                          <span className="nav-dropdown__item-icon">
                            {child.label.split(' ')[0]}
                          </span>
                          {child.label.split(' ').slice(1).join(' ')}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            {/* Desktop Actions */}
            <div className="navbar__actions">
              <Link to="/support" className="navbar__donate">
                <Heart size={14} style={{ display: 'inline', marginRight: 5 }} />
                Support a Child
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className="navbar__hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <div className="hamburger-line" />
              <div className="hamburger-line" />
              <div className="hamburger-line" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'var(--primary-pale)',
                width: 44,
                height: 44,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
              }}
            >
              <X size={20} />
            </button>

            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.8rem',
                color: 'var(--primary)',
                marginBottom: '2rem',
              }}
            >
              DAYA 🌟
            </div>

            {navItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link to={item.to} className="mobile-nav-link">
                  {item.label}
                </Link>
                {item.children &&
                  item.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      style={{
                        display: 'block',
                        paddingLeft: '1.5rem',
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem',
                        fontSize: '1rem',
                        color: 'var(--text-body)',
                        fontFamily: 'var(--font-body)',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      {child.label}
                    </Link>
                  ))}
              </motion.div>
            ))}

            <Link
              to="/support"
              className="btn btn-primary"
              style={{ marginTop: '2rem', alignSelf: 'flex-start' }}
            >
              <Heart size={16} /> Support a Child
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
