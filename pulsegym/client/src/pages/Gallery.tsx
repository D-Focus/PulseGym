/*
 * PulseGym Gallery Page — Dark Luxury Athletic
 * Features: 12+ photos, category filters, lightbox on click
 */
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const GALLERY_HERO_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/about-hero-A8hjHHehDmUWG9BxZHVoYo.webp';

type Category = 'all' | 'gym' | 'training' | 'team';

interface GalleryItem {
  img: string;
  thumb: string;
  category: Category;
  captionBg: string;
  captionEn: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/about-hero-A8hjHHehDmUWG9BxZHVoYo.webp',
    thumb: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/about-hero-A8hjHHehDmUWG9BxZHVoYo.webp',
    category: 'gym',
    captionBg: 'Основна зала — кардио зона',
    captionEn: 'Main Hall — Cardio Zone',
  },
  {
    img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/hero-bg-BS8LQWndjDrA8iJHv4bv4m.webp',
    thumb: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/hero-bg-BS8LQWndjDrA8iJHv4bv4m.webp',
    category: 'training',
    captionBg: 'Силова тренировка',
    captionEn: 'Strength Training',
  },
  {
    img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/gallery-group-eqWSEBcjsK8REcgD9wvKLz.webp',
    thumb: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/gallery-group-eqWSEBcjsK8REcgD9wvKLz.webp',
    category: 'training',
    captionBg: 'Групова тренировка',
    captionEn: 'Group Training',
  },
  {
    img: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/services-pt-C9k8StLio8qnwZAEvnBuZi.webp',
    thumb: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486961411/VcZZnNLEiSdWXenCdMSL7Z/services-pt-C9k8StLio8qnwZAEvnBuZi.webp',
    category: 'team',
    captionBg: 'Персонален треньор в действие',
    captionEn: 'Personal Trainer in Action',
  },
  {
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
    category: 'gym',
    captionBg: 'Свободни тежести',
    captionEn: 'Free Weights Area',
  },
  {
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    category: 'training',
    captionBg: 'Функционален фитнес',
    captionEn: 'Functional Fitness',
  },
  {
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop',
    category: 'training',
    captionBg: 'Spinning клас',
    captionEn: 'Spinning Class',
  },
  {
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=300&fit=crop',
    category: 'team',
    captionBg: 'Треньор Борис Николов',
    captionEn: 'Trainer Boris Nikolov',
  },
  {
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
    category: 'team',
    captionBg: 'Треньор Калина Тодорова',
    captionEn: 'Trainer Kalina Todorova',
  },
  {
    img: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=300&fit=crop',
    category: 'gym',
    captionBg: 'Зона за разтягане',
    captionEn: 'Stretching Zone',
  },
  {
    img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop',
    category: 'gym',
    captionBg: 'Кардио зона',
    captionEn: 'Cardio Zone',
  },
  {
    img: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&h=300&fit=crop',
    category: 'training',
    captionBg: 'Онлайн тренировка',
    captionEn: 'Online Training',
  },
  {
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop',
    category: 'team',
    captionBg: 'Консултация по хранене',
    captionEn: 'Nutrition Consultation',
  },
  {
    img: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=800&h=600&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=400&h=300&fit=crop',
    category: 'gym',
    captionBg: 'Рецепция и лоби',
    captionEn: 'Reception & Lobby',
  },
];

export default function Gallery() {
  const { t, lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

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
          backgroundImage: `url(${GALLERY_HERO_IMG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,11,1) 0%, rgba(10,10,11,0.65) 50%, rgba(10,10,11,0.3) 100%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '4rem' }}>
          <div className="section-label hero-animate-1" style={{ marginBottom: '0.75rem' }}>
            {t('gal.label')}
          </div>
          <h1 className="hero-animate-2" style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            color: 'var(--pg-white)',
            lineHeight: 1.05,
          }}>
            {t('gal.title')}
          </h1>
        </div>
      </section>

      {/* ==================== GALLERY ==================== */}
      <section style={{ padding: '5rem 0', background: 'var(--pg-dark)' }}>
        <div className="container">
          {/* Filters */}
          <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '3rem', justifyContent: 'center' }}>
            {(['all', 'gym', 'training', 'team'] as Category[]).map(cat => (
              <button
                key={cat}
                className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat === 'all' ? t('gal.all') :
                 cat === 'gym' ? t('gal.gym') :
                 cat === 'training' ? t('gal.training') :
                 t('gal.team')}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
            gridAutoRows: '220px',
          }}>
            {filtered.map((item, i) => (
              <div
                key={`${item.img}-${i}`}
                className={`gallery-item reveal delay-${(i % 6 + 1) * 100}`}
                style={{
                  gridRow: i % 7 === 0 || i % 7 === 4 ? 'span 2' : 'span 1',
                }}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={lang === 'bg' ? item.captionBg : item.captionEn}
                onKeyDown={e => e.key === 'Enter' && openLightbox(i)}
              >
                <img
                  src={item.thumb}
                  alt={lang === 'bg' ? item.captionBg : item.captionEn}
                  loading="lazy"
                />
                <div className="gallery-item-overlay">
                  <ZoomIn size={28} color="white" style={{ opacity: 0.9 }} />
                </div>
                {/* Caption on hover */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '0.75rem 1rem',
                  background: 'linear-gradient(to top, rgba(10,10,11,0.9) 0%, transparent 100%)',
                  transform: 'translateY(100%)',
                  transition: 'transform 0.3s ease',
                }}
                  className="gallery-caption"
                >
                  <p style={{ color: 'var(--pg-white)', fontSize: '0.85rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                    {lang === 'bg' ? item.captionBg : item.captionEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== LIGHTBOX ==================== */}
      <div
        className={`lightbox${lightboxIndex !== null ? ' open' : ''}`}
        onClick={closeLightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Image lightbox"
      >
        {lightboxIndex !== null && (
          <>
            <button
              onClick={e => { e.stopPropagation(); prevImage(); }}
              style={{
                position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 4,
                color: 'white',
                width: 48, height: 48,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
                zIndex: 10,
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            <div onClick={e => e.stopPropagation()} style={{ position: 'relative', maxWidth: '90vw' }}>
              <img
                src={filtered[lightboxIndex].img}
                alt={lang === 'bg' ? filtered[lightboxIndex].captionBg : filtered[lightboxIndex].captionEn}
              />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                padding: '1.5rem 1.5rem 1rem',
                borderRadius: '0 0 4px 4px',
              }}>
                <p style={{ color: 'white', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '1rem' }}>
                  {lang === 'bg' ? filtered[lightboxIndex].captionBg : filtered[lightboxIndex].captionEn}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                  {lightboxIndex + 1} / {filtered.length}
                </p>
              </div>
            </div>

            <button
              onClick={e => { e.stopPropagation(); nextImage(); }}
              style={{
                position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 4,
                color: 'white',
                width: 48, height: 48,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
                zIndex: 10,
              }}
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                background: 'rgba(225,29,72,0.8)',
                border: 'none',
                borderRadius: 4,
                color: 'white',
                width: 40, height: 40,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
              }}
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
          </>
        )}
      </div>


    </Layout>
  );
}
