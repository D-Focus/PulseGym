import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'bg' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  bg: {
    // Nav
    'nav.home': 'Начало',
    'nav.about': 'За нас',
    'nav.services': 'Услуги',
    'nav.gallery': 'Галерия',
    'nav.contact': 'Контакти',
    'nav.cta': 'Запиши се',

    // Hero
    'hero.label': 'Добре дошли в PulseGym',
    'hero.title1': 'ПРОМЕНИ',
    'hero.title2': 'ТЯЛОТО СИ.',
    'hero.title3': 'ПРОМЕНИ ЖИВОТА СИ.',
    'hero.subtitle': 'Премиум фитнес зала в сърцето на София. Персонализирани тренировки, топ оборудване и треньори от световна класа.',
    'hero.cta1': 'Започни сега',
    'hero.cta2': 'Разгледай услугите',
    'hero.scroll': 'Превъртете надолу',

    // Stats
    'stats.members': 'Активни членове',
    'stats.trainers': 'Сертифицирани треньори',
    'stats.years': 'Години опит',
    'stats.classes': 'Групови класа',

    // Featured Services
    'feat.label': 'Нашите услуги',
    'feat.title': 'Всичко, от което се нуждаеш',
    'feat.pt.title': 'Личен треньор',
    'feat.pt.desc': 'Индивидуални тренировъчни програми, съобразени с твоите цели и физически възможности.',
    'feat.group.title': 'Групови тренировки',
    'feat.group.desc': 'Динамични класове с мотивираща атмосфера — от HIIT до йога и пилатес.',
    'feat.nutrition.title': 'Хранене и диети',
    'feat.nutrition.desc': 'Персонализирани хранителни планове от сертифицирани диетолози за максимални резултати.',
    'feat.online.title': 'Онлайн програми',
    'feat.online.desc': 'Тренирай навсякъде с нашите дигитални програми, достъпни 24/7 от всяко устройство.',
    'feat.learnmore': 'Научи повече',

    // Testimonials
    'test.label': 'Отзиви',
    'test.title': 'Какво казват нашите членове',

    // CTA Banner
    'cta.title': 'Готов ли си да започнеш?',
    'cta.subtitle': 'Присъедини се към над 1 200 активни членове и трансформирай тялото си с PulseGym.',
    'cta.btn': 'Запиши се сега',
    'cta.free': '7 дни безплатно',

    // About
    'about.label': 'Нашата история',
    'about.title': 'Повече от фитнес зала',
    'about.story': 'PulseGym е основана през 2015 г. с ясна мисия — да създаде премиум фитнес пространство в София, където всеки може да постигне своите цели. Започнахме с 200 кв.м. и 3 треньора. Днес разполагаме с 1 500 кв.м. модерно оборудване, 12 сертифицирани специалисти и над 1 200 активни членове.',
    'about.story2': 'Вярваме, че фитнесът е начин на живот, а не просто навик. Затова предлагаме цялостен подход — тренировки, хранене и менталност — за трайни резултати.',
    'about.mission.label': 'Мисия',
    'about.mission.title': 'Нашата мисия и ценности',
    'about.val1.title': 'Качество',
    'about.val1.desc': 'Само топ оборудване и сертифицирани специалисти.',
    'about.val2.title': 'Резултати',
    'about.val2.desc': 'Фокус върху реални, измерими постижения за всеки член.',
    'about.val3.title': 'Общност',
    'about.val3.desc': 'Подкрепяща среда, в която всеки е добре дошъл.',
    'about.val4.title': 'Иновации',
    'about.val4.desc': 'Постоянно обновяване с най-новите методи и технологии.',
    'about.team.label': 'Нашият екип',
    'about.team.title': 'Запознай се с треньорите',
    'about.cert.label': 'Сертификати',
    'about.cert.title': 'Партньори и сертификати',

    // Services
    'serv.label': 'Нашите услуги',
    'serv.title': 'Всичко за твоята трансформация',
    'serv.pt.title': 'Личен треньор',
    'serv.pt.desc': 'Работи 1:1 с опитен треньор, който ще изгради персонализирана програма, ще следи напредъка ти и ще те мотивира на всяка стъпка.',
    'serv.pt.price': 'от 80 лв / сесия',
    'serv.group.title': 'Групови тренировки',
    'serv.group.desc': 'Над 30 различни класа седмично — HIIT, CrossFit, Yoga, Pilates, Spinning, Zumba и още. Всички включени в абонамента.',
    'serv.group.price': 'включено в абонамент',
    'serv.nutrition.title': 'Хранене и диети',
    'serv.nutrition.desc': 'Индивидуален хранителен план от сертифициран диетолог, съобразен с твоите цели, метаболизъм и хранителни предпочитания.',
    'serv.nutrition.price': 'от 120 лв / консултация',
    'serv.online.title': 'Онлайн програми',
    'serv.online.desc': 'Пълни тренировъчни програми за дома или фитнеса, достъпни 24/7. Видео инструкции, проследяване на напредъка и директна връзка с треньор.',
    'serv.online.price': 'от 40 лв / месец',
    'serv.plans.label': 'Абонаментни планове',
    'serv.plans.title': 'Избери своя план',
    'serv.basic': 'Basic',
    'serv.pro': 'Pro',
    'serv.elite': 'Elite',
    'serv.month': '/ месец',
    'serv.getplan': 'Избери план',
    'serv.mostpopular': 'Най-популярен',
    'serv.schedule.label': 'Програма',
    'serv.schedule.title': 'Групови тренировки — Седмична програма',

    // Gallery
    'gal.label': 'Галерия',
    'gal.title': 'Погледни нашата зала',
    'gal.all': 'Всички',
    'gal.gym': 'Зала',
    'gal.training': 'Тренировки',
    'gal.team': 'Екип',

    // Contact
    'cont.label': 'Контакти',
    'cont.title': 'Свържи се с нас',
    'cont.subtitle': 'Имаш въпроси? Ние сме тук да помогнем. Изпрати ни съобщение или посети ни.',
    'cont.form.name': 'Вашето име',
    'cont.form.email': 'Имейл адрес',
    'cont.form.phone': 'Телефон (по желание)',
    'cont.form.subject': 'Тема',
    'cont.form.message': 'Съобщение',
    'cont.form.send': 'Изпрати съобщение',
    'cont.form.success': 'Съобщението е изпратено успешно! Ще се свържем с вас скоро.',
    'cont.info.address': 'Адрес',
    'cont.info.phone': 'Телефон',
    'cont.info.email': 'Имейл',
    'cont.info.hours': 'Работно време',
    'cont.hours.weekdays': 'Понеделник — Петък',
    'cont.hours.saturday': 'Събота',
    'cont.hours.sunday': 'Неделя',
    'cont.hours.weekdays.val': '06:00 — 23:00',
    'cont.hours.saturday.val': '08:00 — 21:00',
    'cont.hours.sunday.val': '09:00 — 20:00',

    // Footer
    'footer.tagline': 'Трансформирай тялото си. Промени живота си.',
    'footer.links': 'Бързи връзки',
    'footer.services': 'Услуги',
    'footer.contact': 'Контакти',
    'footer.rights': 'Всички права запазени.',

    // Validation
    'val.required': 'Задължително поле',
    'val.email': 'Невалиден имейл адрес',
    'val.minlen': 'Минимум 10 символа',

    // Plan features
    'plan.basic.f1': 'Достъп до залата',
    'plan.basic.f2': 'Групови класове',
    'plan.basic.f3': 'Съблекалня и душ',
    'plan.basic.f4': '—',
    'plan.basic.f5': '—',
    'plan.pro.f1': 'Достъп до залата',
    'plan.pro.f2': 'Групови класове',
    'plan.pro.f3': 'Съблекалня и душ',
    'plan.pro.f4': '2 сесии с треньор',
    'plan.pro.f5': 'Хранителен план',
    'plan.elite.f1': 'Достъп до залата',
    'plan.elite.f2': 'Групови класове',
    'plan.elite.f3': 'Съблекалня и душ',
    'plan.elite.f4': '8 сесии с треньор',
    'plan.elite.f5': 'Хранителен план + диетолог',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.cta': 'Join Now',

    // Hero
    'hero.label': 'Welcome to PulseGym',
    'hero.title1': 'TRANSFORM',
    'hero.title2': 'YOUR BODY.',
    'hero.title3': 'TRANSFORM YOUR LIFE.',
    'hero.subtitle': 'Premium fitness center in the heart of Sofia. Personalized training, top equipment, and world-class coaches.',
    'hero.cta1': 'Get Started',
    'hero.cta2': 'Explore Services',
    'hero.scroll': 'Scroll down',

    // Stats
    'stats.members': 'Active Members',
    'stats.trainers': 'Certified Trainers',
    'stats.years': 'Years of Experience',
    'stats.classes': 'Group Classes',

    // Featured Services
    'feat.label': 'Our Services',
    'feat.title': 'Everything You Need',
    'feat.pt.title': 'Personal Training',
    'feat.pt.desc': 'Individual training programs tailored to your goals and physical capabilities.',
    'feat.group.title': 'Group Classes',
    'feat.group.desc': 'Dynamic classes with motivating atmosphere — from HIIT to yoga and pilates.',
    'feat.nutrition.title': 'Nutrition & Diet',
    'feat.nutrition.desc': 'Personalized nutrition plans from certified dietitians for maximum results.',
    'feat.online.title': 'Online Programs',
    'feat.online.desc': 'Train anywhere with our digital programs, accessible 24/7 from any device.',
    'feat.learnmore': 'Learn More',

    // Testimonials
    'test.label': 'Testimonials',
    'test.title': 'What Our Members Say',

    // CTA Banner
    'cta.title': 'Ready to Start?',
    'cta.subtitle': 'Join over 1,200 active members and transform your body with PulseGym.',
    'cta.btn': 'Sign Up Now',
    'cta.free': '7 days free',

    // About
    'about.label': 'Our Story',
    'about.title': 'More Than a Gym',
    'about.story': 'PulseGym was founded in 2015 with a clear mission — to create a premium fitness space in Sofia where anyone can achieve their goals. We started with 200 sqm and 3 trainers. Today we have 1,500 sqm of modern equipment, 12 certified specialists, and over 1,200 active members.',
    'about.story2': 'We believe fitness is a lifestyle, not just a habit. That\'s why we offer a holistic approach — training, nutrition, and mindset — for lasting results.',
    'about.mission.label': 'Mission',
    'about.mission.title': 'Our Mission & Values',
    'about.val1.title': 'Quality',
    'about.val1.desc': 'Only top equipment and certified specialists.',
    'about.val2.title': 'Results',
    'about.val2.desc': 'Focus on real, measurable achievements for every member.',
    'about.val3.title': 'Community',
    'about.val3.desc': 'A supportive environment where everyone is welcome.',
    'about.val4.title': 'Innovation',
    'about.val4.desc': 'Constantly updating with the latest methods and technologies.',
    'about.team.label': 'Our Team',
    'about.team.title': 'Meet the Trainers',
    'about.cert.label': 'Certifications',
    'about.cert.title': 'Partners & Certifications',

    // Services
    'serv.label': 'Our Services',
    'serv.title': 'Everything for Your Transformation',
    'serv.pt.title': 'Personal Training',
    'serv.pt.desc': 'Work 1:1 with an experienced trainer who will build a personalized program, track your progress, and motivate you every step of the way.',
    'serv.pt.price': 'from 80 BGN / session',
    'serv.group.title': 'Group Classes',
    'serv.group.desc': 'Over 30 different classes per week — HIIT, CrossFit, Yoga, Pilates, Spinning, Zumba and more. All included in membership.',
    'serv.group.price': 'included in membership',
    'serv.nutrition.title': 'Nutrition & Diet',
    'serv.nutrition.desc': 'Individual nutrition plan from a certified dietitian, tailored to your goals, metabolism and dietary preferences.',
    'serv.nutrition.price': 'from 120 BGN / consultation',
    'serv.online.title': 'Online Programs',
    'serv.online.desc': 'Complete training programs for home or gym, accessible 24/7. Video instructions, progress tracking and direct trainer contact.',
    'serv.online.price': 'from 40 BGN / month',
    'serv.plans.label': 'Membership Plans',
    'serv.plans.title': 'Choose Your Plan',
    'serv.basic': 'Basic',
    'serv.pro': 'Pro',
    'serv.elite': 'Elite',
    'serv.month': '/ month',
    'serv.getplan': 'Choose Plan',
    'serv.mostpopular': 'Most Popular',
    'serv.schedule.label': 'Schedule',
    'serv.schedule.title': 'Group Classes — Weekly Schedule',

    // Gallery
    'gal.label': 'Gallery',
    'gal.title': 'Take a Look Inside',
    'gal.all': 'All',
    'gal.gym': 'Gym',
    'gal.training': 'Training',
    'gal.team': 'Team',

    // Contact
    'cont.label': 'Contact',
    'cont.title': 'Get in Touch',
    'cont.subtitle': 'Have questions? We\'re here to help. Send us a message or visit us.',
    'cont.form.name': 'Your Name',
    'cont.form.email': 'Email Address',
    'cont.form.phone': 'Phone (optional)',
    'cont.form.subject': 'Subject',
    'cont.form.message': 'Message',
    'cont.form.send': 'Send Message',
    'cont.form.success': 'Message sent successfully! We will contact you soon.',
    'cont.info.address': 'Address',
    'cont.info.phone': 'Phone',
    'cont.info.email': 'Email',
    'cont.info.hours': 'Opening Hours',
    'cont.hours.weekdays': 'Monday — Friday',
    'cont.hours.saturday': 'Saturday',
    'cont.hours.sunday': 'Sunday',
    'cont.hours.weekdays.val': '06:00 — 23:00',
    'cont.hours.saturday.val': '08:00 — 21:00',
    'cont.hours.sunday.val': '09:00 — 20:00',

    // Footer
    'footer.tagline': 'Transform your body. Change your life.',
    'footer.links': 'Quick Links',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',

    // Validation
    'val.required': 'This field is required',
    'val.email': 'Invalid email address',
    'val.minlen': 'Minimum 10 characters',

    // Plan features
    'plan.basic.f1': 'Gym access',
    'plan.basic.f2': 'Group classes',
    'plan.basic.f3': 'Locker room & shower',
    'plan.basic.f4': '—',
    'plan.basic.f5': '—',
    'plan.pro.f1': 'Gym access',
    'plan.pro.f2': 'Group classes',
    'plan.pro.f3': 'Locker room & shower',
    'plan.pro.f4': '2 trainer sessions',
    'plan.pro.f5': 'Nutrition plan',
    'plan.elite.f1': 'Gym access',
    'plan.elite.f2': 'Group classes',
    'plan.elite.f3': 'Locker room & shower',
    'plan.elite.f4': '8 trainer sessions',
    'plan.elite.f5': 'Nutrition plan + dietitian',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('pg-lang');
    return (saved === 'en' || saved === 'bg') ? saved : 'bg';
  });

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem('pg-lang', l);
  };

  const t = (key: string): string => {
    return translations[lang][key] || translations['bg'][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
