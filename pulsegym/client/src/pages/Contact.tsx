/*
 * PulseGym Contact Page — Dark Luxury Athletic
 * Features: Contact form with validation, Google Maps, contact info, hours, social links
 */
import { useState, FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, CheckCircle2 } from 'lucide-react';
import { MapView } from '@/components/Map';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const { t, lang } = useLanguage();

  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', subject: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = t('val.required');
    if (!form.email.trim()) {
      newErrors.email = t('val.required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t('val.email');
    }
    if (!form.subject.trim()) newErrors.subject = t('val.required');
    if (!form.message.trim()) {
      newErrors.message = t('val.required');
    } else if (form.message.trim().length < 10) {
      newErrors.message = t('val.minlen');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1200);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Layout>
      {/* ==================== PAGE HERO ==================== */}
      <section style={{
        position: 'relative',
        paddingTop: '10rem',
        paddingBottom: '5rem',
        background: 'linear-gradient(135deg, var(--pg-dark) 0%, var(--pg-dark-3) 100%)',
        borderBottom: '1px solid var(--pg-glass-border)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0,
          width: '40%',
          background: 'radial-gradient(ellipse at right, rgba(225,29,72,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label hero-animate-1" style={{ marginBottom: '0.75rem' }}>
            {t('cont.label')}
          </div>
          <h1 className="hero-animate-2" style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            color: 'var(--pg-white)',
            lineHeight: 1.05,
            marginBottom: '1rem',
          }}>
            {t('cont.title')}
          </h1>
          <p className="hero-animate-3" style={{ color: 'var(--pg-gray)', fontSize: '1.05rem', maxWidth: 500 }}>
            {t('cont.subtitle')}
          </p>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <section style={{ padding: '6rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>

            {/* ===== CONTACT FORM ===== */}
            <div className="reveal">
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.75rem', color: 'var(--pg-white)', marginBottom: '2rem' }}>
                {lang === 'bg' ? 'Изпрати съобщение' : 'Send a Message'}
              </h2>

              {/* Success message */}
              <div className={`success-message${submitted ? ' visible' : ''}`} style={{ marginBottom: '1.5rem' }}>
                <CheckCircle2 size={20} />
                {t('cont.form.success')}
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  {/* Name */}
                  <div>
                    <label style={{ display: 'block', color: 'var(--pg-gray)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      {t('cont.form.name')} *
                    </label>
                    <input
                      type="text"
                      className={`form-input${errors.name ? ' error' : ''}`}
                      placeholder={t('cont.form.name')}
                      value={form.name}
                      onChange={e => handleChange('name', e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.35rem' }}>{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ display: 'block', color: 'var(--pg-gray)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      {t('cont.form.email')} *
                    </label>
                    <input
                      type="email"
                      className={`form-input${errors.email ? ' error' : ''}`}
                      placeholder="example@email.com"
                      value={form.email}
                      onChange={e => handleChange('email', e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.35rem' }}>{errors.email}</p>}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  {/* Phone */}
                  <div>
                    <label style={{ display: 'block', color: 'var(--pg-gray)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      {t('cont.form.phone')}
                    </label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+359 8XX XXX XXX"
                      value={form.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label style={{ display: 'block', color: 'var(--pg-gray)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      {t('cont.form.subject')} *
                    </label>
                    <select
                      className={`form-input${errors.subject ? ' error' : ''}`}
                      value={form.subject}
                      onChange={e => handleChange('subject', e.target.value)}
                      aria-invalid={!!errors.subject}
                      style={{ appearance: 'none', cursor: 'pointer' }}
                    >
                      <option value="">{lang === 'bg' ? 'Изберете тема' : 'Select subject'}</option>
                      <option value="membership">{lang === 'bg' ? 'Членство' : 'Membership'}</option>
                      <option value="pt">{lang === 'bg' ? 'Личен треньор' : 'Personal Training'}</option>
                      <option value="group">{lang === 'bg' ? 'Групови тренировки' : 'Group Classes'}</option>
                      <option value="nutrition">{lang === 'bg' ? 'Хранене' : 'Nutrition'}</option>
                      <option value="other">{lang === 'bg' ? 'Друго' : 'Other'}</option>
                    </select>
                    {errors.subject && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.35rem' }}>{errors.subject}</p>}
                  </div>
                </div>

                {/* Message */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', color: 'var(--pg-gray)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    {t('cont.form.message')} *
                  </label>
                  <textarea
                    className={`form-input${errors.message ? ' error' : ''}`}
                    placeholder={lang === 'bg' ? 'Напишете вашето съобщение тук...' : 'Write your message here...'}
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    rows={5}
                    style={{ resize: 'vertical', minHeight: 120 }}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.35rem' }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={submitting}
                  style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.7 : 1 }}
                >
                  {submitting
                    ? (lang === 'bg' ? 'Изпращане...' : 'Sending...')
                    : t('cont.form.send')}
                </button>
              </form>
            </div>

            {/* ===== CONTACT INFO ===== */}
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.75rem', color: 'var(--pg-white)', marginBottom: '2rem' }}>
                {lang === 'bg' ? 'Информация' : 'Information'}
              </h2>

              <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {/* Address */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{
                    width: 44, height: 44, background: 'rgba(225,29,72,0.15)', borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <MapPin size={20} style={{ color: 'var(--pg-red)' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pg-gray)', marginBottom: '0.25rem' }}>
                      {t('cont.info.address')}
                    </div>
                    <div style={{ color: 'var(--pg-white)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                      бул. Витоша 127<br />1408 София, България
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{
                    width: 44, height: 44, background: 'rgba(225,29,72,0.15)', borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Phone size={20} style={{ color: 'var(--pg-red)' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pg-gray)', marginBottom: '0.25rem' }}>
                      {t('cont.info.phone')}
                    </div>
                    <a href="tel:+35929876543" style={{ color: 'var(--pg-white)', fontSize: '0.95rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--pg-red)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--pg-white)')}
                    >
                      +359 2 987 6543
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{
                    width: 44, height: 44, background: 'rgba(225,29,72,0.15)', borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Mail size={20} style={{ color: 'var(--pg-red)' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pg-gray)', marginBottom: '0.25rem' }}>
                      {t('cont.info.email')}
                    </div>
                    <a href="mailto:info@pulsegym.bg" style={{ color: 'var(--pg-white)', fontSize: '0.95rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--pg-red)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--pg-white)')}
                    >
                      info@pulsegym.bg
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{
                    width: 44, height: 44, background: 'rgba(225,29,72,0.15)', borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Clock size={20} style={{ color: 'var(--pg-red)' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pg-gray)', marginBottom: '0.5rem' }}>
                      {t('cont.info.hours')}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {[
                        { day: t('cont.hours.weekdays'), hours: t('cont.hours.weekdays.val') },
                        { day: t('cont.hours.saturday'), hours: t('cont.hours.saturday.val') },
                        { day: t('cont.hours.sunday'), hours: t('cont.hours.sunday.val') },
                      ].map((row, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '2rem', fontSize: '0.9rem' }}>
                          <span style={{ color: 'rgba(248,248,250,0.7)' }}>{row.day}</span>
                          <span style={{ color: 'var(--pg-white)', fontWeight: 600 }}>{row.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="reveal delay-200">
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--pg-gray)', marginBottom: '1rem' }}>
                  {lang === 'bg' ? 'Социални мрежи' : 'Social Media'}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <a href="https://instagram.com/pulsegym.bg" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                    <Instagram size={18} />
                  </a>
                  <a href="https://facebook.com/pulsegym.bg" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                    <Facebook size={18} />
                  </a>
                  <a href="https://youtube.com/@pulsegym" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                    <Youtube size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MAP ==================== */}
      <section style={{ padding: '0 0 6rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div className="reveal" style={{
            height: 420,
            borderRadius: 8,
            overflow: 'hidden',
            border: '1px solid var(--pg-glass-border)',
          }}>
            <MapView
              onMapReady={(map) => {
                // Center on Sofia, Bulgaria — бул. Витоша 127
                const pos = { lat: 42.6697, lng: 23.3219 };
                map.setCenter(pos);
                map.setZoom(15);
                new google.maps.Marker({
                  position: pos,
                  map,
                  title: 'PulseGym',
                  icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 10,
                    fillColor: '#e11d48',
                    fillOpacity: 1,
                    strokeColor: '#ffffff',
                    strokeWeight: 2,
                  },
                });
              }}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
