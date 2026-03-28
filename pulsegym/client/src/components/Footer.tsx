/*
 * PulseGym Footer — Dark Luxury Athletic
 */
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Zap, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--pg-dark)', borderTop: '1px solid var(--pg-glass-border)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: 36, height: 36, background: 'var(--pg-red)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={20} color="white" fill="white" />
              </div>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.4rem', color: 'var(--pg-white)' }}>
                PULSE<span style={{ color: 'var(--pg-red)' }}>GYM</span>
              </span>
            </div>
            <p style={{ color: 'var(--pg-gray)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {t('footer.tagline')}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--pg-red)', marginBottom: '1.25rem' }}>
              {t('footer.links')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { href: '/', label: t('nav.home') },
                { href: '/about', label: t('nav.about') },
                { href: '/services', label: t('nav.services') },
                { href: '/gallery', label: t('nav.gallery') },
                { href: '/contact', label: t('nav.contact') },
              ].map(link => (
                <Link key={link.href} href={link.href} className="footer-link">{link.label}</Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--pg-red)', marginBottom: '1.25rem' }}>
              {t('footer.services')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[t('feat.pt.title'), t('feat.group.title'), t('feat.nutrition.title'), t('feat.online.title')].map(s => (
                <Link key={s} href="/services" className="footer-link">{s}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--pg-red)', marginBottom: '1.25rem' }}>
              {t('footer.contact')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--pg-gray)', fontSize: '0.9rem' }}>
                <MapPin size={16} style={{ color: 'var(--pg-red)', marginTop: 2, flexShrink: 0 }} />
                <span>бул. Витоша 127, 1408 София</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--pg-gray)', fontSize: '0.9rem' }}>
                <Phone size={16} style={{ color: 'var(--pg-red)', flexShrink: 0 }} />
                <a href="tel:+35929876543" className="footer-link">+359 2 987 6543</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--pg-gray)', fontSize: '0.9rem' }}>
                <Mail size={16} style={{ color: 'var(--pg-red)', flexShrink: 0 }} />
                <a href="mailto:info@pulsegym.bg" className="footer-link">info@pulsegym.bg</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--pg-glass-border)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ color: 'var(--pg-gray)', fontSize: '0.85rem' }}>
            © {year} PulseGym. {t('footer.rights')}
          </p>
          <p style={{ color: 'var(--pg-gray)', fontSize: '0.85rem' }}>
            Sofia, Bulgaria — Founded 2015
          </p>
        </div>
      </div>
    </footer>
  );
}
