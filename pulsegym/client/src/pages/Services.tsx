/*
 * PulseGym Services Page — Dark Luxury Athletic
 * Sections: Hero, Service Cards, Pricing Plans, Comparison Table, Group Schedule
 */
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { ArrowRight, Check, X, UserCheck, Layers, Salad, Wifi } from 'lucide-react';

const SERVICES_PT_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/services-pt-C9k8StLio8qnwZAEvnBuZi.webp';

const SCHEDULE = [
  { day: 'bg:Понеделник|en:Monday', classes: [
    { time: '07:00', name: 'bg:Сутрешна йога|en:Morning Yoga', trainer: 'Калина Тодорова', duration: '60 мин' },
    { time: '10:00', name: 'bg:HIIT Blast|en:HIIT Blast', trainer: 'Борис Николов', duration: '45 мин' },
    { time: '18:00', name: 'bg:Spinning|en:Spinning', trainer: 'Виктор Маринов', duration: '50 мин' },
    { time: '19:30', name: 'bg:Пилатес|en:Pilates', trainer: 'Калина Тодорова', duration: '60 мин' },
  ]},
  { day: 'bg:Вторник|en:Tuesday', classes: [
    { time: '07:30', name: 'bg:Функционален фитнес|en:Functional Fitness', trainer: 'Борис Николов', duration: '60 мин' },
    { time: '12:00', name: 'bg:Обедна тренировка|en:Lunch Workout', trainer: 'Виктор Маринов', duration: '45 мин' },
    { time: '18:30', name: 'bg:Zumba|en:Zumba', trainer: 'Калина Тодорова', duration: '55 мин' },
    { time: '20:00', name: 'bg:CrossFit|en:CrossFit', trainer: 'Борис Николов', duration: '60 мин' },
  ]},
  { day: 'bg:Сряда|en:Wednesday', classes: [
    { time: '07:00', name: 'bg:Сутрешна йога|en:Morning Yoga', trainer: 'Калина Тодорова', duration: '60 мин' },
    { time: '10:30', name: 'bg:Аеробика|en:Aerobics', trainer: 'Диана Стефанова', duration: '50 мин' },
    { time: '17:00', name: 'bg:HIIT Blast|en:HIIT Blast', trainer: 'Борис Николов', duration: '45 мин' },
    { time: '19:00', name: 'bg:Силова тренировка|en:Strength Training', trainer: 'Виктор Маринов', duration: '60 мин' },
  ]},
  { day: 'bg:Четвъртък|en:Thursday', classes: [
    { time: '07:30', name: 'bg:Пилатес|en:Pilates', trainer: 'Калина Тодорова', duration: '60 мин' },
    { time: '12:00', name: 'bg:Обедна тренировка|en:Lunch Workout', trainer: 'Борис Николов', duration: '45 мин' },
    { time: '18:00', name: 'bg:Spinning|en:Spinning', trainer: 'Виктор Маринов', duration: '50 мин' },
    { time: '19:30', name: 'bg:Yoga Flow|en:Yoga Flow', trainer: 'Калина Тодорова', duration: '60 мин' },
  ]},
  { day: 'bg:Петък|en:Friday', classes: [
    { time: '07:00', name: 'bg:Функционален фитнес|en:Functional Fitness', trainer: 'Борис Николов', duration: '60 мин' },
    { time: '10:00', name: 'bg:Zumba|en:Zumba', trainer: 'Калина Тодорова', duration: '55 мин' },
    { time: '17:30', name: 'bg:CrossFit|en:CrossFit', trainer: 'Борис Николов', duration: '60 мин' },
    { time: '19:00', name: 'bg:HIIT Blast|en:HIIT Blast', trainer: 'Виктор Маринов', duration: '45 мин' },
  ]},
  { day: 'bg:Събота|en:Saturday', classes: [
    { time: '09:00', name: 'bg:Сутрешна йога|en:Morning Yoga', trainer: 'Калина Тодорова', duration: '75 мин' },
    { time: '10:30', name: 'bg:CrossFit|en:CrossFit', trainer: 'Борис Николов', duration: '60 мин' },
    { time: '12:00', name: 'bg:Spinning|en:Spinning', trainer: 'Виктор Маринов', duration: '50 мин' },
    { time: '14:00', name: 'bg:Пилатес|en:Pilates', trainer: 'Калина Тодорова', duration: '60 мин' },
  ]},
  { day: 'bg:Неделя|en:Sunday', classes: [
    { time: '09:30', name: 'bg:Yoga Flow|en:Yoga Flow', trainer: 'Калина Тодорова', duration: '75 мин' },
    { time: '11:00', name: 'bg:Функционален фитнес|en:Functional Fitness', trainer: 'Борис Николов', duration: '60 мин' },
    { time: '13:00', name: 'bg:Аеробика|en:Aerobics', trainer: 'Диана Стефанова', duration: '50 мин' },
  ]},
];

function getDayName(day: string, lang: string) {
  const parts = day.split('|');
  const bg = parts[0].replace('bg:', '');
  const en = parts[1].replace('en:', '');
  return lang === 'bg' ? bg : en;
}

function getClassName(name: string, lang: string) {
  const parts = name.split('|');
  const bg = parts[0].replace('bg:', '');
  const en = parts[1].replace('en:', '');
  return lang === 'bg' ? bg : en;
}

export default function Services() {
  const { t, lang } = useLanguage();

  const services = [
    {
      icon: <UserCheck size={32} />,
      img: SERVICES_PT_IMG,
      titleKey: 'serv.pt.title',
      descKey: 'serv.pt.desc',
      priceKey: 'serv.pt.price',
    },
    {
      icon: <Layers size={32} />,
      img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/gallery-group-eqWSEBcjsK8REcgD9wvKLz.webp',
      titleKey: 'serv.group.title',
      descKey: 'serv.group.desc',
      priceKey: 'serv.group.price',
    },
    {
      icon: <Salad size={32} />,
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
      titleKey: 'serv.nutrition.title',
      descKey: 'serv.nutrition.desc',
      priceKey: 'serv.nutrition.price',
    },
    {
      icon: <Wifi size={32} />,
      img: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600&h=400&fit=crop',
      titleKey: 'serv.online.title',
      descKey: 'serv.online.desc',
      priceKey: 'serv.online.price',
    },
  ];

  const plans = [
    {
      nameKey: 'serv.basic',
      price: '60',
      color: 'var(--pg-gray)',
      featured: false,
      features: ['plan.basic.f1', 'plan.basic.f2', 'plan.basic.f3', 'plan.basic.f4', 'plan.basic.f5'],
      included: [true, true, true, false, false],
    },
    {
      nameKey: 'serv.pro',
      price: '100',
      color: 'var(--pg-red)',
      featured: true,
      features: ['plan.pro.f1', 'plan.pro.f2', 'plan.pro.f3', 'plan.pro.f4', 'plan.pro.f5'],
      included: [true, true, true, true, true],
    },
    {
      nameKey: 'serv.elite',
      price: '150',
      color: '#f59e0b',
      featured: false,
      features: ['plan.elite.f1', 'plan.elite.f2', 'plan.elite.f3', 'plan.elite.f4', 'plan.elite.f5'],
      included: [true, true, true, true, true],
    },
  ];

  return (
    <Layout>
      {/* ==================== PAGE HERO ==================== */}
      <section style={{
        position: 'relative',
        height: '50vh',
        minHeight: 380,
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${SERVICES_PT_IMG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,11,1) 0%, rgba(10,10,11,0.65) 50%, rgba(10,10,11,0.3) 100%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '4rem' }}>
          <div className="section-label hero-animate-1" style={{ marginBottom: '0.75rem' }}>
            {t('serv.label')}
          </div>
          <h1 className="hero-animate-2" style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            color: 'var(--pg-white)',
            lineHeight: 1.05,
          }}>
            {t('serv.title')}
          </h1>
        </div>
      </section>

      {/* ==================== SERVICE CARDS ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {services.map((svc, i) => (
              <div key={i} className={`service-card reveal delay-${(i + 1) * 100}`}>
                <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={svc.img}
                    alt={t(svc.titleKey)}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(to top, rgba(10,10,11,0.8) 0%, transparent 100%)',
                    height: 80,
                  }} />
                </div>
                <div style={{ padding: '2rem' }}>
                  <div style={{ color: 'var(--pg-red)', marginBottom: '1rem' }}>{svc.icon}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', color: 'var(--pg-white)', marginBottom: '0.75rem' }}>
                    {t(svc.titleKey)}
                  </h3>
                  <p style={{ color: 'var(--pg-gray)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {t(svc.descKey)}
                  </p>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--pg-glass-border)',
                  }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: 'var(--pg-red)', fontSize: '1rem' }}>
                      {t(svc.priceKey)}
                    </span>
                    <Link href="/contact" style={{
                      color: 'var(--pg-white)',
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      transition: 'color 0.2s ease',
                    }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--pg-red)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--pg-white)')}
                    >
                      {lang === 'bg' ? 'Запиши се' : 'Sign Up'} <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PRICING PLANS ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('serv.plans.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('serv.plans.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
            {plans.map((plan, i) => (
              <div key={i} className={`pricing-card reveal delay-${(i + 1) * 100}${plan.featured ? ' featured' : ''}`}>
                {plan.featured && (
                  <div style={{
                    position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--pg-red)',
                    color: 'white',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    padding: '0.3rem 1rem',
                    borderRadius: '0 0 4px 4px',
                    whiteSpace: 'nowrap',
                  }}>
                    {t('serv.mostpopular')}
                  </div>
                )}

                <div style={{ marginBottom: '1.5rem', paddingTop: plan.featured ? '0.5rem' : 0 }}>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: '1.5rem',
                    color: plan.color,
                    marginBottom: '0.5rem',
                  }}>
                    {t(plan.nameKey)}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '3rem', color: 'var(--pg-white)', lineHeight: 1 }}>
                      {plan.price}
                    </span>
                    <span style={{ color: 'var(--pg-gray)', fontSize: '0.9rem' }}>
                      лв{t('serv.month')}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {plan.features.map((fKey, fi) => (
                    <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                      {plan.included[fi] ? (
                        <Check size={16} style={{ color: 'var(--pg-red)', flexShrink: 0 }} />
                      ) : (
                        <X size={16} style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0 }} />
                      )}
                      <span style={{ color: plan.included[fi] ? 'rgba(248,248,250,0.85)' : 'rgba(248,248,250,0.3)' }}>
                        {t(fKey)}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className={plan.featured ? 'btn-primary' : 'btn-outline'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {t('serv.getplan')}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== COMPARISON TABLE ==================== */}
      <section style={{ padding: '5rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ overflowX: 'auto' }}>
            <table className="compare-table reveal" style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', color: 'var(--pg-gray)' }}>
                    {lang === 'bg' ? 'Включено' : 'Included'}
                  </th>
                  <th style={{ textAlign: 'center', color: 'var(--pg-gray)' }}>{t('serv.basic')}</th>
                  <th style={{ textAlign: 'center', color: 'var(--pg-red)' }} className="featured-col">{t('serv.pro')}</th>
                  <th style={{ textAlign: 'center', color: '#f59e0b' }}>{t('serv.elite')}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: lang === 'bg' ? 'Достъп до залата' : 'Gym access', basic: true, pro: true, elite: true },
                  { label: lang === 'bg' ? 'Групови класове' : 'Group classes', basic: true, pro: true, elite: true },
                  { label: lang === 'bg' ? 'Съблекалня и душ' : 'Locker room & shower', basic: true, pro: true, elite: true },
                  { label: lang === 'bg' ? 'Сесии с личен треньор' : 'Personal trainer sessions', basic: false, pro: '2/мес', elite: '8/мес' },
                  { label: lang === 'bg' ? 'Хранителен план' : 'Nutrition plan', basic: false, pro: true, elite: true },
                  { label: lang === 'bg' ? 'Консултация с диетолог' : 'Dietitian consultation', basic: false, pro: false, elite: true },
                  { label: lang === 'bg' ? 'Онлайн програма' : 'Online program', basic: false, pro: false, elite: true },
                  { label: lang === 'bg' ? 'Приоритетна поддръжка' : 'Priority support', basic: false, pro: false, elite: true },
                ].map((row, i) => (
                  <tr key={i}>
                    <td style={{ color: 'rgba(248,248,250,0.8)', fontWeight: 500 }}>{row.label}</td>
                    <td style={{ textAlign: 'center' }}>
                      {row.basic === true ? <Check size={16} style={{ color: 'var(--pg-red)', margin: 'auto' }} /> :
                       row.basic === false ? <X size={16} style={{ color: 'rgba(255,255,255,0.2)', margin: 'auto' }} /> :
                       <span style={{ color: 'var(--pg-gray)', fontSize: '0.85rem' }}>{row.basic}</span>}
                    </td>
                    <td style={{ textAlign: 'center' }} className="featured-col">
                      {row.pro === true ? <Check size={16} style={{ color: 'var(--pg-red)', margin: 'auto' }} /> :
                       row.pro === false ? <X size={16} style={{ color: 'rgba(255,255,255,0.2)', margin: 'auto' }} /> :
                       <span style={{ color: 'var(--pg-red)', fontSize: '0.85rem', fontWeight: 700 }}>{row.pro}</span>}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {row.elite === true ? <Check size={16} style={{ color: '#f59e0b', margin: 'auto' }} /> :
                       row.elite === false ? <X size={16} style={{ color: 'rgba(255,255,255,0.2)', margin: 'auto' }} /> :
                       <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: 700 }}>{row.elite}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== GROUP SCHEDULE ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('serv.schedule.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('serv.schedule.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {SCHEDULE.map((day, di) => (
              <div key={di} className={`glass-card reveal delay-${(di % 4 + 1) * 100}`} style={{ borderRadius: 8, overflow: 'hidden' }}>
                <div style={{
                  background: di === 5 || di === 6 ? 'rgba(225,29,72,0.15)' : 'var(--pg-dark-4)',
                  padding: '0.875rem 1.25rem',
                  borderBottom: '1px solid var(--pg-glass-border)',
                }}>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: di === 5 || di === 6 ? 'var(--pg-red)' : 'var(--pg-white)',
                  }}>
                    {getDayName(day.day, lang)}
                  </h3>
                </div>
                <table className="schedule-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {day.classes.map((cls, ci) => (
                      <tr key={ci}>
                        <td style={{ color: 'var(--pg-red)', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', width: 60 }}>
                          {cls.time}
                        </td>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--pg-white)', fontSize: '0.9rem' }}>
                            {getClassName(cls.name, lang)}
                          </div>
                          <div style={{ color: 'var(--pg-gray)', fontSize: '0.75rem' }}>
                            {cls.trainer} · {cls.duration}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
