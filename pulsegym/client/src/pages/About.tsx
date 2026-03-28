/*
 * PulseGym About Page — Dark Luxury Athletic
 * Sections: Hero, Story, Mission & Values, Team, Certifications
 */
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { ArrowRight, CheckCircle2, Trophy, Heart, Lightbulb, Users } from 'lucide-react';

const ABOUT_HERO = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/about-hero-A8hjHHehDmUWG9BxZHVoYo.webp';

const TEAM = [
  {
    name: 'Виктор Маринов',
    nameEn: 'Viktor Marinov',
    role: 'Главен треньор / Силови тренировки',
    roleEn: 'Head Coach / Strength Training',
    bio: 'Бивш национален шампион по вдигане на тежести. 12 години опит в персоналните тренировки. Специализиран в силова подготовка и трансформация на тялото.',
    bioEn: 'Former national weightlifting champion. 12 years of personal training experience. Specialized in strength training and body transformation.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop&crop=face',
    certs: ['NSCA-CPT', 'CSCS'],
  },
  {
    name: 'Калина Тодорова',
    nameEn: 'Kalina Todorova',
    role: 'Инструктор по йога и пилатес',
    roleEn: 'Yoga & Pilates Instructor',
    bio: 'Сертифициран инструктор по йога (RYT-500) и пилатес. 8 години опит. Специализирана в гъвкавост, баланс и ментално здраве.',
    bioEn: 'Certified yoga instructor (RYT-500) and pilates. 8 years experience. Specialized in flexibility, balance and mental wellness.',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop&crop=face',
    certs: ['RYT-500', 'Pilates Pro'],
  },
  {
    name: 'Борис Николов',
    nameEn: 'Boris Nikolov',
    role: 'HIIT и функционален треньор',
    roleEn: 'HIIT & Functional Trainer',
    bio: 'Бивш военен инструктор. Специализиран в HIIT, CrossFit и функционален фитнес. 9 години опит. Работил с елитни спортисти.',
    bioEn: 'Former military instructor. Specialized in HIIT, CrossFit and functional fitness. 9 years experience. Worked with elite athletes.',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop&crop=face',
    certs: ['CrossFit L2', 'ACSM-CPT'],
  },
  {
    name: 'Диана Стефанова',
    nameEn: 'Diana Stefanova',
    role: 'Диетолог и нутриционист',
    roleEn: 'Dietitian & Nutritionist',
    bio: 'Магистър по хранителни науки. 7 години опит в спортното хранене. Изготвя индивидуални хранителни планове за над 300 клиента.',
    bioEn: 'Master\'s degree in nutritional sciences. 7 years in sports nutrition. Creates individual nutrition plans for over 300 clients.',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face',
    certs: ['RD', 'CSSD'],
  },
];

const CERTS = [
  { name: 'NSCA', full: 'National Strength & Conditioning Association' },
  { name: 'ACE', full: 'American Council on Exercise' },
  { name: 'ACSM', full: 'American College of Sports Medicine' },
  { name: 'CrossFit', full: 'CrossFit Level 2 Certified' },
  { name: 'Yoga Alliance', full: 'Yoga Alliance RYT-500' },
  { name: 'Precision Nutrition', full: 'Precision Nutrition Level 2' },
];

export default function About() {
  const { t, lang } = useLanguage();

  return (
    <Layout>
      {/* ==================== PAGE HERO ==================== */}
      <section style={{
        position: 'relative',
        height: '55vh',
        minHeight: 400,
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${ABOUT_HERO})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,11,1) 0%, rgba(10,10,11,0.6) 50%, rgba(10,10,11,0.3) 100%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '4rem' }}>
          <div className="section-label hero-animate-1" style={{ marginBottom: '0.75rem' }}>
            {t('about.label')}
          </div>
          <h1 className="hero-animate-2" style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            color: 'var(--pg-white)',
            lineHeight: 1.05,
          }}>
            {t('about.title')}
          </h1>
        </div>
      </section>

      {/* ==================== STORY ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
            {/* Text */}
            <div>
              <div className="section-label reveal" style={{ marginBottom: '1rem' }}>
                {t('about.label')}
              </div>
              <h2 className="section-title reveal delay-100" style={{ marginBottom: '1.5rem' }}>
                {t('about.title')}
              </h2>
              <p className="reveal delay-200" style={{ color: 'rgba(248,248,250,0.75)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '1rem' }}>
                {t('about.story')}
              </p>
              <p className="reveal delay-300" style={{ color: 'rgba(248,248,250,0.75)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1rem' }}>
                {t('about.story2')}
              </p>
              <div className="reveal delay-400" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {[
                  lang === 'bg' ? '1 500 кв.м. модерно оборудване' : '1,500 sqm of modern equipment',
                  lang === 'bg' ? '12 сертифицирани специалисти' : '12 certified specialists',
                  lang === 'bg' ? 'Основана в София, 2015' : 'Founded in Sofia, 2015',
                  lang === 'bg' ? 'Над 1 200 активни членове' : 'Over 1,200 active members',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(248,248,250,0.8)', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} style={{ color: 'var(--pg-red)', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/services" className="btn-primary reveal delay-500">
                {lang === 'bg' ? 'Разгледай услугите' : 'Explore Services'} <ArrowRight size={18} />
              </Link>
            </div>

            {/* Image grid */}
            <div className="reveal-right" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=380&fit=crop"
                alt="Gym interior"
                loading="lazy"
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 6 }}
              />
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop"
                alt="Training"
                loading="lazy"
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 6, marginTop: '2rem' }}
              />
              <img
                src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=200&fit=crop"
                alt="Group class"
                loading="lazy"
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 6, marginTop: '-2rem' }}
              />
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&h=200&fit=crop"
                alt="Nutrition"
                loading="lazy"
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 6 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MISSION & VALUES ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('about.mission.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('about.mission.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: <Trophy size={32} />, titleKey: 'about.val1.title', descKey: 'about.val1.desc' },
              { icon: <CheckCircle2 size={32} />, titleKey: 'about.val2.title', descKey: 'about.val2.desc' },
              { icon: <Heart size={32} />, titleKey: 'about.val3.title', descKey: 'about.val3.desc' },
              { icon: <Lightbulb size={32} />, titleKey: 'about.val4.title', descKey: 'about.val4.desc' },
            ].map((val, i) => (
              <div key={i} className={`glass-card reveal delay-${(i + 1) * 100}`} style={{
                padding: '2.5rem 2rem',
                borderRadius: 8,
                textAlign: 'center',
                transition: 'all 0.35s ease',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(225,29,72,0.4)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--pg-glass-border)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div style={{ color: 'var(--pg-red)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                  {val.icon}
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.3rem', color: 'var(--pg-white)', marginBottom: '0.75rem' }}>
                  {t(val.titleKey)}
                </h3>
                <p style={{ color: 'var(--pg-gray)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {t(val.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('about.team.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('about.team.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {TEAM.map((member, i) => (
              <div key={i} className={`team-card reveal delay-${(i + 1) * 100}`} style={{ height: 420 }}>
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="team-card-overlay" />
                <div className="team-card-info">
                  <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.5rem' }}>
                    {member.certs.map(c => (
                      <span key={c} style={{
                        background: 'var(--pg-red)',
                        color: 'white',
                        fontSize: '0.65rem',
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 3,
                      }}>{c}</span>
                    ))}
                  </div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.3rem', color: 'var(--pg-white)' }}>
                    {lang === 'bg' ? member.name : member.nameEn}
                  </h3>
                  <p style={{ color: 'var(--pg-red)', fontSize: '0.8rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: '0.05em' }}>
                    {lang === 'bg' ? member.role : member.roleEn}
                  </p>
                  <p className="team-card-bio">
                    {lang === 'bg' ? member.bio : member.bioEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CERTIFICATIONS ==================== */}
      <section style={{ padding: '5rem 0', background: 'var(--pg-dark-2)', borderTop: '1px solid var(--pg-glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('about.cert.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('about.cert.title')}</h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {CERTS.map((cert, i) => (
              <div key={i} className={`glass-card reveal delay-${(i % 4 + 1) * 100}`} style={{
                padding: '1.25rem 2rem',
                borderRadius: 6,
                textAlign: 'center',
                minWidth: 160,
              }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.3rem', color: 'var(--pg-red)', marginBottom: '0.25rem' }}>
                  {cert.name}
                </div>
                <div style={{ color: 'var(--pg-gray)', fontSize: '0.75rem', lineHeight: 1.4 }}>
                  {cert.full}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section style={{ padding: '5rem 0', background: 'var(--pg-dark)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title reveal" style={{ marginBottom: '1rem' }}>
            {lang === 'bg' ? 'Готов да тренираш с нас?' : 'Ready to Train With Us?'}
          </h2>
          <p className="reveal delay-100" style={{ color: 'var(--pg-gray)', marginBottom: '2rem', fontSize: '1rem' }}>
            {lang === 'bg' ? 'Свържи се с нас и запиши безплатна пробна тренировка.' : 'Contact us and book a free trial workout.'}
          </p>
          <Link href="/contact" className="btn-primary reveal delay-200">
            {lang === 'bg' ? 'Свържи се с нас' : 'Contact Us'} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
