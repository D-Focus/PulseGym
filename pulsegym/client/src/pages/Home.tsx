/*
 * PulseGym Home Page — Dark Luxury Athletic
 * Sections: Hero, Stats, Featured Services, Testimonials, CTA Banner
 */
import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import {
  ChevronDown, ArrowRight, Star, Quote,
  Users, Award, Clock, Dumbbell,
  UserCheck, Layers, Salad, Wifi
} from 'lucide-react';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/hero-bg-BS8LQWndjDrA8iJHv4bv4m.webp';

// Unsplash trainer/testimonial avatars
const TESTIMONIALS_DATA = [
  {
    name: 'Александър Петров',
    nameEn: 'Alexander Petrov',
    role: 'Член от 2021',
    roleEn: 'Member since 2021',
    text: 'PulseGym промени живота ми. За 6 месеца свалих 18 кг и изградих мускулна маса, за която мечтаех. Треньорите са изключителни!',
    textEn: 'PulseGym changed my life. In 6 months I lost 18 kg and built the muscle mass I dreamed of. The trainers are exceptional!',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Мария Иванова',
    nameEn: 'Maria Ivanova',
    role: 'Член от 2020',
    roleEn: 'Member since 2020',
    text: 'Груповите тренировки са невероятни! Инструкторите са мотивиращи, а атмосферата е заразителна. Не пропускам нито един клас.',
    textEn: 'The group classes are incredible! The instructors are motivating and the atmosphere is contagious. I never miss a class.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Стефан Георгиев',
    nameEn: 'Stefan Georgiev',
    role: 'Член от 2022',
    roleEn: 'Member since 2022',
    text: 'Оборудването е топ, залата е чиста и добре поддържана. Личният ми треньор Виктор е страхотен — резултатите говорят сами.',
    textEn: 'The equipment is top-notch, the gym is clean and well-maintained. My personal trainer Viktor is great — results speak for themselves.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Елена Димитрова',
    nameEn: 'Elena Dimitrova',
    role: 'Член от 2019',
    roleEn: 'Member since 2019',
    text: 'Хранителният план от диетолога на PulseGym в комбинация с тренировките ми дадоха резултати, за които не вярвах, че са възможни.',
    textEn: 'The nutrition plan from PulseGym\'s dietitian combined with training gave me results I didn\'t believe were possible.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Николай Стоянов',
    nameEn: 'Nikolay Stoyanov',
    role: 'Член от 2023',
    roleEn: 'Member since 2023',
    text: 'Онлайн програмата е перфектна за натоварените дни. Тренирам когато мога, а треньорът следи напредъка ми онлайн.',
    textEn: 'The online program is perfect for busy days. I train when I can, and the trainer monitors my progress online.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
  },
  {
    name: 'Виктория Колева',
    nameEn: 'Victoria Koleva',
    role: 'Член от 2021',
    roleEn: 'Member since 2021',
    text: 'Най-добрата инвестиция в себе си! Персоналът е приятелски настроен, залата е модерна и резултатите са реални.',
    textEn: 'The best investment in yourself! The staff is friendly, the gym is modern and the results are real.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face',
  },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!start || !ref.current) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (ref.current) ref.current.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return ref;
}

function StatCounter({ value, suffix = '', duration = 2000 }: { value: number; suffix?: string; duration?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime: number | null = null;
          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            if (numRef.current) numRef.current.textContent = Math.floor(eased * value).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <div ref={containerRef}>
      <span ref={numRef} className="stat-number">0</span>
      <span className="stat-number" style={{ color: 'var(--pg-red)' }}>{suffix}</span>
    </div>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();

  const featuredServices = [
    { icon: <UserCheck size={28} />, key: 'pt', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=260&fit=crop' },
    { icon: <Layers size={28} />, key: 'group', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=260&fit=crop' },
    { icon: <Salad size={28} />, key: 'nutrition', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=260&fit=crop' },
    { icon: <Wifi size={28} />, key: 'online', img: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&h=260&fit=crop' },
  ];

  return (
    <Layout>
      {/* ==================== HERO ==================== */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(105deg, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.7) 50%, rgba(10,10,11,0.4) 100%)',
        }} />
        {/* Red accent line */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'var(--pg-red)', zIndex: 2 }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '8rem', paddingBottom: '6rem' }}>
          <div style={{ maxWidth: 700 }}>
            <div className="section-label hero-animate-1" style={{ marginBottom: '1.5rem' }}>
              {t('hero.label')}
            </div>

            <h1 style={{ marginBottom: '1rem' }}>
              <div className="hero-animate-2" style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                color: 'var(--pg-white)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                {t('hero.title1')}
              </div>
              <div className="hero-animate-3" style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                color: 'var(--pg-red)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                {t('hero.title2')}
              </div>
              <div className="hero-animate-3" style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                color: 'rgba(248,248,250,0.6)',
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
                marginTop: '0.25rem',
              }}>
                {t('hero.title3')}
              </div>
            </h1>

            <p className="hero-animate-4" style={{
              color: 'rgba(248,248,250,0.75)',
              fontSize: '1.1rem',
              lineHeight: 1.7,
              maxWidth: 520,
              marginBottom: '2.5rem',
            }}>
              {t('hero.subtitle')}
            </p>

            <div className="hero-animate-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link href="/contact" className="btn-primary">
                {t('hero.cta1')} <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-outline">
                {t('hero.cta2')}
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          color: 'rgba(248,248,250,0.4)', fontSize: '0.7rem', letterSpacing: '0.15em',
          textTransform: 'uppercase', fontFamily: "'Barlow Condensed', sans-serif",
          zIndex: 2,
        }}>
          <span>{t('hero.scroll')}</span>
          <ChevronDown size={20} className="scroll-indicator" />
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section style={{ background: 'var(--pg-dark-2)', padding: '5rem 0', borderBottom: '1px solid var(--pg-glass-border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Users size={24} />, value: 1200, suffix: '+', label: t('stats.members') },
              { icon: <Award size={24} />, value: 12, suffix: '', label: t('stats.trainers') },
              { icon: <Clock size={24} />, value: 10, suffix: '+', label: t('stats.years') },
              { icon: <Dumbbell size={24} />, value: 30, suffix: '+', label: t('stats.classes') },
            ].map((stat, i) => (
              <div key={i} className="reveal" style={{
                textAlign: 'center',
                padding: '2rem 1rem',
                borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                transitionDelay: `${i * 0.1}s`,
              }}>
                <div style={{ color: 'var(--pg-red)', marginBottom: '0.75rem', display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <StatCounter value={stat.value} suffix={stat.suffix} />
                <p style={{ color: 'var(--pg-gray)', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, marginTop: '0.5rem' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED SERVICES ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('feat.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('feat.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {featuredServices.map((svc, i) => (
              <div key={i} className={`service-card reveal delay-${(i + 1) * 100}`}>
                <div style={{ height: 200, overflow: 'hidden' }}>
                  <img
                    src={svc.img}
                    alt={t(`feat.${svc.key}.title`)}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ color: 'var(--pg-red)', marginBottom: '0.75rem' }}>{svc.icon}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: 'var(--pg-white)', marginBottom: '0.5rem' }}>
                    {t(`feat.${svc.key}.title`)}
                  </h3>
                  <p style={{ color: 'var(--pg-gray)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {t(`feat.${svc.key}.desc`)}
                  </p>
                  <Link href="/services" style={{ color: 'var(--pg-red)', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', transition: 'gap 0.2s ease' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.gap = '0.6rem'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.gap = '0.35rem'; }}
                  >
                    {t('feat.learnmore')} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section style={{ padding: '7rem 0', background: 'var(--pg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
              {t('test.label')}
            </div>
            <h2 className="section-title reveal delay-100">{t('test.title')}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {TESTIMONIALS_DATA.map((item, i) => (
              <div key={i} className={`testimonial-card reveal delay-${(i % 3 + 1) * 100}`}>
                {/* Stars */}
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {Array.from({ length: item.rating }).map((_, si) => (
                    <Star key={si} size={16} fill="var(--pg-red)" color="var(--pg-red)" />
                  ))}
                </div>
                {/* Quote icon */}
                <Quote size={28} style={{ color: 'rgba(225,29,72,0.3)', marginBottom: '0.75rem' }} />
                {/* Text */}
                <p style={{ color: 'rgba(248,248,250,0.8)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {lang === 'bg' ? item.text : item.textEn}
                </p>
                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--pg-red)' }}
                  />
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: 'var(--pg-white)', fontSize: '1rem' }}>
                      {lang === 'bg' ? item.name : item.nameEn}
                    </div>
                    <div style={{ color: 'var(--pg-gray)', fontSize: '0.8rem' }}>
                      {lang === 'bg' ? item.role : item.roleEn}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section style={{
        padding: '6rem 0',
        background: 'linear-gradient(135deg, var(--pg-dark-3) 0%, rgba(225,29,72,0.08) 50%, var(--pg-dark-3) 100%)',
        borderTop: '1px solid var(--pg-glass-border)',
        borderBottom: '1px solid var(--pg-glass-border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', right: '-5%', top: '50%', transform: 'translateY(-50%)',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(225,29,72,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="section-label reveal" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            PulseGym Sofia
          </div>
          <h2 className="section-title reveal delay-100" style={{ marginBottom: '1rem' }}>
            {t('cta.title')}
          </h2>
          <p className="reveal delay-200" style={{ color: 'var(--pg-gray)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto 2.5rem' }}>
            {t('cta.subtitle')}
          </p>
          <div className="reveal delay-300" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
            <Link href="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2.5rem' }}>
              {t('cta.btn')} <ArrowRight size={18} />
            </Link>
            <span style={{ color: 'var(--pg-gray)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: 'var(--pg-red)', fontWeight: 700 }}>✓</span>
              {t('cta.free')}
            </span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
