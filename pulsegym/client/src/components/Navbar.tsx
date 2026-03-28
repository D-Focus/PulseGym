/*
 * PulseGym Navbar — Dark Luxury Athletic
 * Floating nav with scroll blur, active link detection, language toggle, hamburger menu
 */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Zap } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/services', label: t('nav.services') },
    { href: '/gallery', label: t('nav.gallery') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location === '/';
    return location.startsWith(href);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 36, height: 36,
                background: 'var(--pg-red)',
                borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Zap size={20} color="white" fill="white" />
              </div>
              <span style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: '1.4rem',
                letterSpacing: '-0.02em',
                color: 'var(--pg-white)',
              }}>
                PULSE<span style={{ color: 'var(--pg-red)' }}>GYM</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden md:flex">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link${isActive(link.href) ? ' active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side: lang toggle + CTA + hamburger */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Language toggle */}
              <div className="lang-toggle">
                <button
                  className={`lang-btn${lang === 'bg' ? ' active' : ''}`}
                  onClick={() => setLang('bg')}
                  aria-label="Български"
                >BG</button>
                <button
                  className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                  onClick={() => setLang('en')}
                  aria-label="English"
                >EN</button>
              </div>

              {/* CTA button — desktop only */}
              <Link href="/contact" className="btn-primary hidden md:inline-flex" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}>
                {t('nav.cta')}
              </Link>

              {/* Hamburger — mobile only */}
              <button
                className={`hamburger md:hidden${menuOpen ? ' open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <div style={{ position: 'absolute', top: '1.25rem', right: '1rem' }}>
          <button
            className={`hamburger open`}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Logo in mobile menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <div style={{ width: 36, height: 36, background: 'var(--pg-red)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={20} color="white" fill="white" />
          </div>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.4rem', color: 'var(--pg-white)' }}>
            PULSE<span style={{ color: 'var(--pg-red)' }}>GYM</span>
          </span>
        </div>

        {navLinks.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: '2rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: isActive(link.href) ? 'var(--pg-red)' : 'var(--pg-white)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
              animationDelay: `${i * 0.06}s`,
            }}
          >
            {link.label}
          </Link>
        ))}

        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <div className="lang-toggle">
            <button className={`lang-btn${lang === 'bg' ? ' active' : ''}`} onClick={() => setLang('bg')}>BG</button>
            <button className={`lang-btn${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')}>EN</button>
          </div>
        </div>

        <Link href="/contact" className="btn-primary" style={{ marginTop: '0.5rem' }}>
          {t('nav.cta')}
        </Link>
      </div>
    </>
  );
}
