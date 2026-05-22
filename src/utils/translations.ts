import { Language } from '../types';

export type TranslationKey = 
  | 'nav.home'
  | 'nav.about'
  | 'nav.skills'
  | 'nav.projects'
  | 'nav.contact'
  | 'hero.title'
  | 'hero.subtitle'
  | 'hero.tagline'
  | 'hero.cta.projects'
  | 'hero.cta.contact'
  | 'common.theme'
  | 'common.language'
  | 'common.admin'
  | 'footer.rights'
  | 'phase1.title'
  | 'phase1.subtitle'
  | 'phase1.desc';

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.title': 'Futuristic Portfolio',
    'hero.subtitle': 'Frontend Engineer & Apprentice Backend Architect',
    'hero.tagline': 'Crafting immersive digital universes with flawless motion and cinematic glassmorphism.',
    'hero.cta.projects': 'View Missions',
    'hero.cta.contact': 'Establish Connection',
    'common.theme': 'System Theme',
    'common.language': 'Language',
    'common.admin': 'Admin Terminal',
    'footer.rights': 'All frequencies secured. Core system operational.',
    'phase1.title': 'Phase 1 Operational',
    'phase1.subtitle': 'Atmospheric Layer & Baseline Established',
    'phase1.desc': 'The underlying architecture is now stable. Responsive layouts, global typography, glassmorphism UI structures, and micro-motion vectors are active. Awaiting your approval to mount Phase 2 (Navbar & Advanced Design System).'
  },
  uz: {
    'nav.home': 'Bosh sahifa',
    'nav.about': 'Haqida',
    'nav.skills': 'Ko\'nikmalar',
    'nav.projects': 'Loyihalar',
    'nav.contact': 'Aloqa',
    'hero.title': 'Kelajak Portfoliom',
    'hero.subtitle': 'Frontend Muhandis va Bekend Me\'mori Shogirdi',
    'hero.tagline': 'Mukammal harakatlar va kinematik glassmorfizm bilan interaktiv raqamli dunyolarni yaratish.',
    'hero.cta.projects': 'Loyihalar',
    'hero.cta.contact': 'Aloqa O\'rnatish',
    'common.theme': 'Tizim Mavzusi',
    'common.language': 'Til',
    'common.admin': 'Admin Terminali',
    'footer.rights': 'Barcha chastotalar xavfsiz. Tizim to\'liq ishlamoqda.',
    'phase1.title': '1-Bosqich Ishga Tushirildi',
    'phase1.subtitle': 'Atmosfera Qatlami va Baza O\'rnatildi',
    'phase1.desc': 'Asosiy me\'morchilik hozir barqaror. Moslashuvchan maketlar, global tipografiya, glassmorfizm interfeys tizimi va mikro-harakatlar ishlamoqda. 2-bosqichni (Navbar va ilg\'or dizayn tizimi) boshlash uchun ruxsatingiz kutilmoqda.'
  },
  ru: {
    'nav.home': 'Главная',
    'nav.about': 'О себе',
    'nav.skills': 'Навыки',
    'nav.projects': 'Проекты',
    'nav.contact': 'Контакты',
    'hero.title': 'Футуристичное Портфолио',
    'hero.subtitle': 'Фронтенд Инженер и Будущий Архитектор Бэкенда',
    'hero.tagline': 'Создание иммерсивных цифровых вселенных с безупречной анимацией и кинематографическим глассморфизмом.',
    'hero.cta.projects': 'Смотреть проекты',
    'hero.cta.contact': 'Установить связь',
    'common.theme': 'Тема интерфейса',
    'common.language': 'Язык',
    'common.admin': 'Админ Терминал',
    'footer.rights': 'Все частоты защищены. Ядро системы активно.',
    'phase1.title': 'Фаза 1 Активна',
    'phase1.subtitle': 'Архитектурный Каркас и База Успешно Запущены',
    'phase1.desc': 'Базовая архитектура теперь стабильна. Адаптивная верстка, глобальная типографика, компоненты глассморфизма и микро-анимации запущены. Ожидание вашего подтверждения для перехода к Фазе 2 (Навигация и расширенная дизайн-система).'
  }
};
