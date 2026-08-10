import React from 'react';
import { Sparkles, Instagram, Facebook, Linkedin, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="logo" style={{ color: 'white' }}>
              <div className="logo-icon">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="logo-text" style={{ color: 'white' }}>
                Clean<span style={{ color: '#38bdf8' }}>anada</span>
              </span>
            </a>
            <p>
              Canada's premier choice for eco-friendly residential and commercial cleaning excellence. Spotless spaces, guaranteed satisfaction.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>Home</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</a></li>
              <li><a href="#before-after" onClick={(e) => handleNavClick(e, 'before-after')}>Before & After</a></li>
              <li><a href="#why-us" onClick={(e) => handleNavClick(e, 'why-us')}>Why Choose Us</a></li>
              <li><a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')}>How It Works</a></li>
              <li><a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Our Services</h4>
            <ul className="footer-links">
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Residential Cleaning</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Commercial Office Care</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Deep Sanitization</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Move-In / Out Cleaning</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Post-Construction Clean</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact & Service Hubs</h4>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <Phone className="w-4 h-4 text-sky-400" />
                <span>1-800-CLEAN-CA</span>
              </div>
              <div className="footer-contact-item">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>hello@cleananada.ca</span>
              </div>
              <div className="footer-contact-item">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Toronto • Vancouver • Calgary</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 Cleananada Cleaning Services Inc. All rights reserved.</div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Satisfaction Guarantee</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
