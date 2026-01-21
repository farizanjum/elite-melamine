'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

const footerLinks = {
  collections: [
    { name: 'Dinnerware', href: '#' },
    { name: 'Serving Bowls', href: '#' },
    { name: 'Custom Orders', href: '#' },
    { name: 'New Arrivals', href: '#' },
  ],
  hospitality: [
    { name: 'Hotels', href: '#' },
    { name: 'Restaurants', href: '#' },
    { name: 'Catering', href: '#' },
    { name: 'Case Studies', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        position: 'relative',
        backgroundColor: '#020617',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}
    >
      {/* Footer Links Grid */}
      <div style={{ maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto', padding: '4rem 1.5rem' }}>
        <div className="footer-grid">
          {/* Col 1: Brand with Subtle Glow */}
          <div className="footer-brand" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              {/* Subtle Glow Effect */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50px',
                  transform: 'translate(-50%, -50%)',
                  width: '120px',
                  height: '60px',
                  background: 'radial-gradient(ellipse, rgba(56,189,248,0.15) 0%, transparent 70%)',
                  filter: 'blur(12px)',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
              <Image
                src="/images/logo.png"
                alt="Elite Melamine"
                width={200}
                height={65}
                className="footer-logo"
                style={{
                  height: '4.5rem',
                  width: 'auto',
                  objectFit: 'contain',
                  position: 'relative',
                  zIndex: 1
                }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 300, fontSize: '0.875rem' }}>
              <MapPin style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0, marginTop: '0.1rem' }} />
              <span>
                Level 24, Boulevard Plaza<br />
                Downtown Dubai, UAE
              </span>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem', fontWeight: 500 }}>Collections</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {footerLinks.collections.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', fontWeight: 300, textDecoration: 'none' }}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Hospitality */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem', fontWeight: 500 }}>Hospitality</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {footerLinks.hospitality.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', fontWeight: 300, textDecoration: 'none' }}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Connect - Horizontal Layout */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem', fontWeight: 500 }}>Connect</h4>
            {/* Social + Contact in horizontal row */}
            <div className="connect-row" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              {/* Social Icons */}
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    textDecoration: 'none',
                  }}
                >
                  <social.icon style={{ width: '1rem', height: '1rem' }} />
                </a>
              ))}
              {/* Email */}
              <a href="mailto:info@elitemelamine.ae" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontWeight: 300, textDecoration: 'none' }}>
                <Mail style={{ width: '1rem', height: '1rem' }} />
                <span className="connect-text">info@elitemelamine.ae</span>
              </a>
              {/* Phone */}
              <a href="tel:+971501234567" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontWeight: 300, textDecoration: 'none' }}>
                <Phone style={{ width: '1rem', height: '1rem' }} />
                <span className="connect-text">+971 50 123 4567</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{
          maxWidth: '80rem',
          marginLeft: 'auto',
          marginRight: 'auto',
          padding: '1.5rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', fontWeight: 300, letterSpacing: '0.05em' }}>
            © 2026 ELITE MELAMINE. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', fontWeight: 300, letterSpacing: '0.05em', textDecoration: 'none' }}>PRIVACY</Link>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', fontWeight: 300, letterSpacing: '0.05em', textDecoration: 'none' }}>TERMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
