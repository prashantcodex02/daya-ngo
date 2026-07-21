import { Link } from 'react-router-dom';
import { siteInfo } from '../data/content';
import { Heart, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-kidzu">
      {/* Top Wave */}
      <div className="footer-kidzu__top-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
          <path d="M0,60 C320,120 420,0 720,60 C1020,120 1120,0 1440,60 L1440,120 L0,120 Z" fill="#fffcf0"></path>
        </svg>
      </div>

      <div className="footer-kidzu__content">
        <div className="container">
          
          {/* Top Section */}
          <div className="footer-kidzu__top-section">
            {/* Brand Area */}
            <div className="footer-kidzu__brand-area">
              <div className="footer-kidzu__logo">
                <div className="footer-kidzu__logo-icon">⭐</div>
                <div className="footer-kidzu__logo-text">DAYA</div>
              </div>
              <p className="footer-kidzu__desc">
                A non-profit organization providing a safe, caring, and joyful environment for children in Odisha. 
                Compassion drives every action.
              </p>
              <div className="footer-kidzu__socials">
                <a href={siteInfo.social.facebook} target="_blank" rel="noreferrer" className="footer-kidzu__social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer" className="footer-kidzu__social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href={siteInfo.social.instagram} target="_blank" rel="noreferrer" className="footer-kidzu__social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/* Branch Cards */}
            <div className="footer-kidzu__branches">
              <div className="footer-kidzu__branch-card">
                <div className="footer-kidzu__branch-header">
                  <h4>Head Office</h4>
                  <div className="footer-kidzu__flag">🇮🇳</div>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <MapPin size={14} className="footer-kidzu__detail-icon" />
                  <span>HIG 3-138, Satyasai Enclave, Khandagiri, Bhubaneswar</span>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <Phone size={14} className="footer-kidzu__detail-icon" />
                  <span>{siteInfo.phone}</span>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <Mail size={14} className="footer-kidzu__detail-icon" />
                  <span>{siteInfo.email}</span>
                </div>
              </div>

              <div className="footer-kidzu__branch-card">
                <div className="footer-kidzu__branch-header">
                  <h4>Field Center</h4>
                  <div className="footer-kidzu__flag">🌱</div>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <MapPin size={14} className="footer-kidzu__detail-icon" />
                  <span>Badapada Village, Near Khordha, Odisha, India</span>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <Phone size={14} className="footer-kidzu__detail-icon" />
                  <span>Support Center: +91 7992700541</span>
                </div>
                <div className="footer-kidzu__branch-detail">
                  <Mail size={14} className="footer-kidzu__detail-icon" />
                  <span>field@dayaindia.org</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="footer-kidzu__divider" />

          {/* Links Section */}
          <div className="footer-kidzu__links-section">
            <div className="footer-kidzu__links-col">
              <h4>Quick Links</h4>
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/reports">Reports</Link>
              <Link to="/partners">Partners</Link>
            </div>
            <div className="footer-kidzu__links-col">
              <h4>Our Projects</h4>
              <Link to="/projects">All Projects</Link>
              <Link to="/projects/play-school">Play School</Link>
              <Link to="/projects/development-center">Development Center</Link>
              <Link to="/projects/health">Health Project</Link>
            </div>
            <div className="footer-kidzu__links-col">
              <h4>Get Involved</h4>
              <Link to="/donate">Donate Now</Link>
              <Link to="/support">Support a Child</Link>
              <Link to="/volunteer">Volunteer</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
            <div className="footer-kidzu__links-col">
              <h4>Legal Info</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
              <Link to="/fcra">FCRA Registration</Link>
              <Link to="/12a">12A Certificate</Link>
            </div>
          </div>
        </div>

        {/* Decorative Emojis on sides */}
        <div className="footer-kidzu__decor footer-kidzu__decor-left">🧸</div>
        <div className="footer-kidzu__decor footer-kidzu__decor-right">🎒</div>
      </div>

      {/* Bottom Wave & Copyright */}
      <div className="footer-kidzu__bottom">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="footer-kidzu__bottom-wave-svg">
          <path d="M0,30 C320,90 420,-30 720,30 C1020,90 1120,-30 1440,30 L1440,120 L0,120 Z" fill="#cde2eb"></path>
        </svg>
        <div className="footer-kidzu__copyright">
          Copyright © DAYA All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
