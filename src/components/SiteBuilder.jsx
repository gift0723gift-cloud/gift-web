import { useState, useEffect } from 'react';
import Room3DPreview from './Room3DPreview';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Box,
  Calculator,
  Send,
  Globe,
  Check,
  RotateCcw,
  ArrowUpRight,
  SlidersHorizontal
} from 'lucide-react';

const BUILDER_COPY = {
  ru: {
    eyebrow: 'Наглядное сравнение и расчёт',
    title: 'Что именно входит в цену',
    subtitle:
      'Переключайте вкладки над макетом и щёлкайте опции справа — сразу видно, чем простой сайт за 45 000 ₽ отличается от расширенной сборки.',
    tabBase: 'Простой сайт · 45 000 ₽',
    tabCustom: 'Ваша сборка',
    basePrice: 45000,
    baseIncludedTitle: 'Уже входит в простой сайт (45 000 ₽):',
    baseIncluded: [
      'Чистый код (React + Tailwind) без абонентки конструкторов',
      '5–7 смысловых экранов и аккуратная типографика',
      'Адаптация под телефоны, планшеты и ПК',
      'Выгрузка на хостинг и подключение домена'
    ],
    totalLabel: 'Ориентир по сборке',
    termLabel: 'Примерный срок',
    resetLabel: 'Сбросить к базе',
    ctaLabel: 'Обсудить эту сборку в Telegram',
    daysUnit: 'дн.',
    baseOnlyNote: 'Сейчас выбран чистый базовый сайт — включите нужные опции справа',
    viewingBaseHint: 'Показан базовый сайт без эффектов. Нажмите «Ваша сборка» или любой тумблер справа.',
    currency: (val) => `${val.toLocaleString('ru-RU')} ₽`,
    preview: {
      brand: 'АТМОСФЕРА',
      nav: ['Услуги', 'Проекты', 'Контакты'],
      tagBase: 'Студия ремонта · Базовый макет',
      tagCustom: 'Студия ремонта · Интерактивный сайт',
      h1a: 'Ремонт квартир',
      h1b: 'с фиксированной сметой',
      lead: 'Понятная структура, быстрая загрузка и акценты на главном предложении без перегруза.',
      cards: [
        { title: 'Замер и смета', sub: 'Бесплатно за 1 день' },
        { title: 'Дизайн-проект', sub: 'От 14 дней по договору' },
        { title: 'Гарантия 3 года', sub: 'Поэтапная оплата' }
      ],
      calcTitle: 'Живой калькулятор (можно подвигать)',
      calcAreaLabel: 'Площадь квартиры',
      calcUnit: 'м²',
      calcRate: 3200,
      baseBtn: 'Оставить заявку',
      customBtn: 'Рассчитать проект',
      tgBadge: 'Заявка улетает в ваш Telegram за 1 сек',
      tgPlaceholder: '+7 (999) 123-45-67',
      tgBtn: 'Отправить в TG'
    },
    addons: [
      {
        id: 'motion',
        icon: Sparkles,
        title: 'Анимации и живой отклик',
        desc: 'Плавные переходы, свечение карточек и мягкая реакция на курсор',
        price: 15000,
        days: 2
      },
      {
        id: 'threeD',
        icon: Box,
        title: '3D-графика / интерактивный фон',
        desc: 'Объёмная сцена на первом экране для сильного первого впечатления',
        price: 30000,
        days: 4
      },
      {
        id: 'calc',
        icon: Calculator,
        title: 'Калькулятор расчёта или квиз',
        desc: 'Клиент сам двигает параметры и сразу видит ориентир цены',
        price: 18000,
        days: 3
      },
      {
        id: 'telegram',
        icon: Send,
        title: 'Заявки сразу в Telegram',
        desc: 'Форма обратной связи с мгновенной отправкой в чат или таблицу',
        price: 10000,
        days: 1
      },
      {
        id: 'multilang',
        icon: Globe,
        title: 'Второй язык (RU / EN)',
        desc: 'Переключатель языков в шапке и отдельная версия контента',
        price: 15000,
        days: 2
      }
    ],
    buildTgText: (selectedTitles, totalFormatted) =>
      selectedTitles.length > 0
        ? `Привет! Посмотрел конструктор на сайте. Интересует сборка: База + ${selectedTitles.join(' + ')} (~${totalFormatted}).`
        : `Привет! Посмотрел конструктор на сайте. Интересует простой базовый сайт (~${totalFormatted}).`
  },
  en: {
    eyebrow: 'Visual Comparison & Estimator',
    title: 'See what goes into the price',
    subtitle:
      'Switch tabs above the preview and toggle options on the right to see the exact difference between a clean baseline site and a custom build.',
    tabBase: 'Simple Site · $550',
    tabCustom: 'Your Build',
    basePrice: 550,
    baseIncludedTitle: 'Included in Simple Site ($550):',
    baseIncluded: [
      'Clean custom code (React + Tailwind) with no monthly builder fees',
      '5–7 clear content sections and sharp typography',
      'Full mobile, tablet, and desktop responsiveness',
      'Deployment and custom domain connection'
    ],
    totalLabel: 'Estimated total',
    termLabel: 'Estimated timeline',
    resetLabel: 'Reset to baseline',
    ctaLabel: 'Discuss this build on Telegram',
    daysUnit: 'days',
    baseOnlyNote: 'Clean baseline selected — toggle options on the right to preview upgrades',
    viewingBaseHint: 'Viewing clean baseline without upgrades. Switch to "Your Build" or toggle any module.',
    currency: (val) => `$${val.toLocaleString('en-US')}`,
    preview: {
      brand: 'ATMOSFERA',
      nav: ['Services', 'Projects', 'Contact'],
      tagBase: 'Interior Studio · Baseline Layout',
      tagCustom: 'Interior Studio · Interactive Build',
      h1a: 'Home renovation',
      h1b: 'with fixed transparent pricing',
      lead: 'Clear layout, fast loading, and focus on what you offer without visual clutter.',
      cards: [
        { title: 'Site Estimate', sub: 'Free within 24h' },
        { title: 'Design Plan', sub: 'From 2 weeks' },
        { title: '3-Year Warranty', sub: 'Milestone payments' }
      ],
      calcTitle: 'Live Calculator (try dragging)',
      calcAreaLabel: 'Apartment area',
      calcUnit: 'm²',
      calcRate: 42,
      baseBtn: 'Contact Us',
      customBtn: 'Start Project',
      tgBadge: 'Lead lands in your Telegram in 1 sec',
      tgPlaceholder: '+1 (555) 123-4567',
      tgBtn: 'Send to TG'
    },
    addons: [
      {
        id: 'motion',
        icon: Sparkles,
        title: 'UI Motion & Micro-interactions',
        desc: 'Smooth transitions, soft card glow, and responsive hover physics',
        price: 180,
        days: 2
      },
      {
        id: 'threeD',
        icon: Box,
        title: '3D Graphics / Interactive Stage',
        desc: 'Lightweight browser 3D centerpiece for strong first impression',
        price: 350,
        days: 4
      },
      {
        id: 'calc',
        icon: Calculator,
        title: 'Interactive Calculator / Quiz',
        desc: 'Lets visitors adjust parameters and see an instant estimate',
        price: 220,
        days: 3
      },
      {
        id: 'telegram',
        icon: Send,
        title: 'Instant Telegram Leads',
        desc: 'Lead form connected directly to your Telegram chat or Sheet',
        price: 120,
        days: 1
      },
      {
        id: 'multilang',
        icon: Globe,
        title: 'Bilingual Mode (RU / EN)',
        desc: 'Header language switcher with localized copy and links',
        price: 180,
        days: 2
      }
    ],
    buildTgText: (selectedTitles, totalFormatted) =>
      selectedTitles.length > 0
        ? `Hi! I checked the builder on your site. Interested in: Baseline + ${selectedTitles.join(' + ')} (~${totalFormatted}).`
        : `Hi! I checked the builder on your site. Interested in a clean baseline website (~${totalFormatted}).`
  }
};
function InteractiveFeatureCard({
  card,
  index,
  showMotion,
  isPremiumTheme,
  isAutoActive = false,
}) {
  const [hover, setHover] = useState({ active: false, rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMove = (e) => {
    if (!showMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHover({
      active: true,
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 12,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleLeave = () => {
    setHover({ active: false, rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const isLit = showMotion && (hover.active || isAutoActive);

  return (
    <motion.div
      initial={showMotion ? { opacity: 0, y: 18, scale: 0.94 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 22,
        delay: showMotion ? index * 0.08 : 0,
      }}
    >
      <motion.div
        animate={{
          y: hover.active ? -5 : isAutoActive ? -4 : 0,
          scale: hover.active ? 1.02 : isAutoActive ? 1.015 : 1,
          rotateX: showMotion && hover.active ? hover.rx : isAutoActive ? 3 : 0,
          rotateY: showMotion && hover.active ? hover.ry : 0,
        }}
        whileTap={showMotion ? { scale: 0.97, y: -2 } : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ transformPerspective: 700 }}
        className={`relative overflow-hidden rounded-2xl border p-3.5 transition-colors duration-300 ${
          showMotion ? 'cursor-pointer' : ''
        } ${
          isPremiumTheme
            ? isLit
              ? 'border-amber-300/65 bg-amber-300/[0.08] shadow-[0_10px_28px_rgba(251,191,36,0.12)]'
              : showMotion
                ? 'border-amber-300/20 bg-white/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
                : 'border-white/10 bg-white/[0.04]'
            : 'border-stone-300/80 bg-white'
        }`}
      >
        {/* Свет за курсором (или мягкое свечение во время авто-волны) */}
        {/* Наклонный блик волной по 3 карточкам (работает и на ПК, и на телефоне) */}
        {showMotion && (
          <motion.div
            initial={{ x: '-160%', skewX: -20 }}
            animate={{ x: '260%', skewX: -20 }}
            transition={{
              duration: 0.85,
              delay: 0.15 + index * 0.22,
              repeat: Infinity,
              repeatDelay: 3.2,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent"
          />
        )}

        {/* Световая волна при проходе цикла по карточке */}
        {isAutoActive && (
          <motion.div
            initial={{ x: '-130%', opacity: 0.9 }}
            animate={{ x: '230%', opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent"
          />
        )}

        <div className="relative z-10 text-xs font-bold leading-snug">{card.title}</div>
        <div
          className={`relative z-10 mt-1 text-[11px] ${
            isPremiumTheme ? 'text-stone-400' : 'text-stone-500'
          }`}
        >
          {card.sub}
        </div>
      </motion.div>
    </motion.div>
  );
}

function MagneticPreviewBtn({ label, showMotion, isPremiumTheme }) {
  const [offset, setOffset] = useState({ x: 0, y: 0, hovered: false });

  const handleMove = (e) => {
    if (!showMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setOffset({ x: dx, y: dy, hovered: true });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, hovered: false });
  };

  return (
    <motion.span
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        x: showMotion ? offset.x : 0,
        y: showMotion ? offset.y : 0,
      }}
      whileTap={showMotion ? { scale: 0.94 } : undefined}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className={`relative overflow-hidden inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold select-none ${
        showMotion ? 'cursor-pointer' : ''
      } ${
        isPremiumTheme
          ? 'bg-amber-300 text-stone-950 shadow-[0_0_24px_rgba(251,191,36,0.3)]'
          : 'bg-stone-900 text-white'
      }`}
    >
      {/* Периодический глянцевый блик (видно и на ПК, и на телефоне) */}
      {showMotion && (
        <motion.span
          initial={{ x: '-140%' }}
          animate={{ x: '260%' }}
          transition={{
            duration: 0.95,
            repeat: Infinity,
            repeatDelay: 3.2,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      )}
      <span className="relative z-10">{label}</span>
      <motion.span
        animate={showMotion && offset.hovered ? { x: 2.5, y: -2.5 } : { x: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="relative z-10 inline-flex"
      >
        <ArrowUpRight size={14} />
      </motion.span>
    </motion.span>
  );
}

export function SiteBuilder({ lang = 'ru', telegramUrl }) {
  const t = BUILDER_COPY[lang] || BUILDER_COPY.ru;
  const p = t.preview;

  const [viewTab, setViewTab] = useState('custom'); // 'base' | 'custom'
  const [area, setArea] = useState(65);
  const [activeNavIdx, setActiveNavIdx] = useState(0);
  const [isPreviewHovered, setIsPreviewHovered] = useState(false);
const [autoCardIdx, setAutoCardIdx] = useState(-1);

  const [selected, setSelected] = useState({
    motion: true,
    threeD: false,
    calc: false,
    telegram: false,
    multilang: false
  });

  const toggleAddon = (id) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
    setViewTab('custom');
  };

  const resetAll = () => {
    setSelected({
      motion: false,
      threeD: false,
      calc: false,
      telegram: false,
      multilang: false
    });
    setViewTab('base');
  };

  const activeAddons = t.addons.filter((a) => selected[a.id]);
  const totalPrice =
    t.basePrice + activeAddons.reduce((sum, item) => sum + item.price, 0);
  const minDays = 5 + activeAddons.reduce((sum, item) => sum + item.days, 0);
  const maxDays = minDays + 3;
  const totalFormatted = t.currency(totalPrice);

  // Что именно рендерим в окне превью прямо сейчас
  const isBaseView = viewTab === 'base';
  const showMotion = !isBaseView && selected.motion;
  const show3D = !isBaseView && selected.threeD;
  const showCalc = !isBaseView && selected.calc;
  const showTg = !isBaseView && selected.telegram;
  const showLang = !isBaseView && selected.multilang;
  const isPremiumTheme = showMotion || show3D;

  const tgMessage = t.buildTgText(
    activeAddons.map((a) => a.title),
    totalFormatted
  );
  const tgLinkWithPreset = `${telegramUrl}?text=${encodeURIComponent(tgMessage)}`;
useEffect(() => {
  if (!showMotion || isPreviewHovered) {
    setAutoCardIdx(-1);
    return;
  }

  // Последовательность: карточка 0 -> 1 -> 2 -> короткая пауза -> повтор
  const pattern = [0, 1, 2, -1, -1];
  let step = 0;

  const runStep = () => {
    const idx = pattern[step % pattern.length];
    setAutoCardIdx(idx);
    if (idx >= 0) {
      setActiveNavIdx(idx % p.nav.length);
    }
    step += 1;
  };

  // Первый запуск с небольшой задержкой, чтобы глаз успел перейти с тумблера на макет
  const startTimer = setTimeout(runStep, 350);
  const interval = setInterval(runStep, 1300);

 return () => {
    clearTimeout(startTimer);
    clearInterval(interval);
  };
}, [showMotion, isPreviewHovered, p.nav.length]);


  return (
    <section
      id="pricing"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8 overflow-x-clip"
    >
      {/* Заголовок секции */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-300/90">
            {t.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="self-start md:self-end inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-stone-300 transition-colors cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>{t.resetLabel}</span>
        </button>
      </div>

      {/* Основная сетка */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ЛЕВАЯ ЧАСТЬ: Чистое окно живого превью */}
        <div className="lg:col-span-7 space-y-4">
          {/* Переключатель «Простой сайт» / «Ваша сборка» */}
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#0d0e12]/90 p-1.5">
            {[
              { id: 'base', label: t.tabBase },
              { id: 'custom', label: `${t.tabCustom} · ${totalFormatted}` }
            ].map((tab) => {
              const active = viewTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewTab(tab.id)}
                  className={`relative rounded-xl px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-stone-950' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="builder-preview-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-xl ${
                        tab.id === 'base' ? 'bg-stone-100' : 'bg-amber-300'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

{/* Быстрые переключатели над макетом только для мобильных */}
<div className="flex flex-wrap gap-1.5 lg:hidden">
  {t.addons.map((addon) => {
    const isOn = selected[addon.id];
    const shortLabel = addon.title.includes('RU / EN')
      ? 'RU / EN'
      : addon.title.includes('Telegram')
        ? 'Telegram'
        : addon.title.split(' ')[0];

    return (
      <button
        key={`mob-${addon.id}`}
        type="button"
        onClick={() => toggleAddon(addon.id)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
          isOn
            ? 'border-amber-300/60 bg-amber-300/15 text-amber-200'
            : 'border-white/15 bg-white/[0.03] text-stone-400'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isOn ? 'bg-amber-300' : 'bg-stone-500'
          }`}
        />
        <span>{shortLabel}</span>
      </button>
    );
  })}
</div>

          {/* Окно браузера с мини-сайтом (без перекрытий и шторки) */}
          <div
            className={`relative rounded-3xl border overflow-hidden shadow-2xl transition-colors duration-500 ${
              isPremiumTheme
                ? 'border-amber-300/30 bg-[#0a0b10] text-white'
                : 'border-white/15 bg-[#f3f3ef] text-stone-900'
            }`}
          >
            {/* Фоновые эффекты только при включённых Motion / 3D */}
            {showMotion && (
              <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
            )}
            {show3D && (
              <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(251,191,36,0.55)_1px,transparent_1px)] [background-size:20px_20px]" />
            )}

          <div className="relative z-10 p-5 sm:p-6 min-h-[430px] flex flex-col justify-between gap-5">
              {/* 1. Шапка мини-сайта */}
              <div
                className={`flex items-center justify-between gap-3 pb-3.5 border-b ${
                  isPremiumTheme ? 'border-white/10' : 'border-stone-300/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-extrabold tracking-widest ${
                      isPremiumTheme ? 'text-white' : 'text-stone-900'
                    }`}
                  >
                    {p.brand}
                  </span>
                </div>

                {/* Навигация: при включённой анимации под пунктами плавно перетекает пилюля */}
                <div className="hidden sm:flex items-center gap-1 text-[11px] font-medium">
                  {p.nav.map((item, idx) => {
                    const isActive = showMotion && activeNavIdx === idx;
                    return (
                      <button
                        key={item}
                        type="button"
                        onMouseEnter={() => showMotion && setActiveNavIdx(idx)}
                        onClick={() => showMotion && setActiveNavIdx(idx)}
                        className={`relative rounded-full px-2.5 py-1 transition-colors ${
                          showMotion
                            ? isActive
                              ? 'text-amber-200 cursor-pointer'
                              : 'text-stone-400 hover:text-stone-200 cursor-pointer'
                            : 'opacity-65 cursor-default'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="builder-nav-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full border border-amber-300/35 bg-amber-300/15"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  {showLang && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold border ${
                        isPremiumTheme
                          ? 'border-amber-300/45 bg-amber-300/15 text-amber-200'
                          : 'border-stone-900/20 bg-stone-900 text-white'
                      }`}
                    >
                      RU / EN
                    </motion.span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      isPremiumTheme
                        ? 'bg-white/10 text-stone-200'
                        : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {isBaseView ? '45 000 ₽' : totalFormatted}
                  </span>
                </div>
              </div>

              {/* 2. Главный экран мини-сайта (слева текст, справа 3D если включено) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div
                  key={showMotion ? 'hero-motion-on' : 'hero-motion-off'}
                  className={show3D ? 'sm:col-span-8 space-y-2.5' : 'sm:col-span-12 space-y-2.5'}
                >
                  <motion.span
                    initial={showMotion ? { opacity: 0, y: 10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] border ${
                      isPremiumTheme
                        ? 'border-amber-300/35 bg-amber-300/10 text-amber-200'
                        : 'border-stone-300 bg-white text-stone-600'
                    }`}
                  >
                    {isPremiumTheme ? p.tagCustom : p.tagBase}
                  </motion.span>

                  <motion.h3
                    initial={showMotion ? { opacity: 0, y: 14 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: showMotion ? 0.06 : 0 }}
                    className="text-2xl sm:text-3xl font-extrabold leading-[1.12] tracking-tight"
                  >
                    <span className="block">{p.h1a}</span>
                    <span
                      className={
                        isPremiumTheme
                          ? 'block bg-gradient-to-r from-amber-200 via-stone-100 to-amber-300 bg-clip-text text-transparent'
                          : 'block text-stone-500'
                      }
                    >
                      {p.h1b}
                    </span>
                  </motion.h3>

                  <motion.p
                    initial={showMotion ? { opacity: 0, y: 12 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: showMotion ? 0.12 : 0 }}
                    className={`text-xs sm:text-sm leading-relaxed max-w-md ${
                      isPremiumTheme ? 'text-stone-400' : 'text-stone-600'
                    }`}
                  >
                    {p.lead}
                  </motion.p>
                </div>

                {/* 3D-объект появляется только когда включён тумблер 3D */}
                <AnimatePresence>
                  {show3D && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.35 }}
                      className="sm:col-span-4 flex items-center justify-center"
                    >
                      <Room3DPreview
                        lang={lang}
                        className="h-[220px] w-full max-w-[270px]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
{/* 3. Средняя зона: 3 карточки всегда на месте + выезжающий калькулятор */}
              <div className="space-y-3">
                <div
                  key={showMotion ? 'cards-motion-on' : 'cards-motion-off'}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                >
                  {p.cards.map((card, idx) => (
                    <InteractiveFeatureCard
                      key={card.title}
                      card={card}
                      index={idx}
                      showMotion={showMotion}
                      isPremiumTheme={isPremiumTheme}
                      isAutoActive={showMotion && !isPreviewHovered && autoCardIdx === idx}
                    />
                  ))}
                </div>

                <AnimatePresence initial={false}>
                  {showCalc && (
                    <motion.div
                      key="calc-block"
                      initial={{ opacity: 0, height: 0, y: -6 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`rounded-2xl border p-4 space-y-3 ${
                          isPremiumTheme
                            ? 'border-amber-300/35 bg-amber-300/[0.08]'
                            : 'border-stone-300 bg-white shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span
                            className={`font-bold flex items-center gap-1.5 ${
                              isPremiumTheme ? 'text-amber-200' : 'text-stone-900'
                            }`}
                          >
                            <SlidersHorizontal size={13} />
                            <span>{p.calcTitle}</span>
                          </span>
                      
                         <span
  className={`font-mono text-sm font-extrabold whitespace-nowrap shrink-0 ${
    isPremiumTheme ? 'text-white' : 'text-stone-900'
  }`}
>
  {t.currency(area * p.calcRate)}
</span>
                          </div>
                          <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] opacity-75 font-mono">
                      <span>{p.calcAreaLabel}</span>
                      <span>
                        {area} {p.calcUnit}
                      </span>
                    </div>
                          <input
                            type="range"
                            min={30}
                            max={120}
                            step={5}
                            value={area}
                            aria-label={p.calcAreaLabel}
                            onChange={(e) => setArea(Number(e.target.value))}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 4. Нижняя зона: либо форма заявок в Telegram, либо обычная кнопка */}
              <div className="pt-1">
                {showTg ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      isPremiumTheme
                        ? 'border-emerald-400/35 bg-emerald-500/[0.10]'
                        : 'border-emerald-600/30 bg-emerald-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`font-mono text-[10px] font-semibold ${
                          isPremiumTheme ? 'text-emerald-300' : 'text-emerald-700'
                        }`}
                      >
                        {p.tgBadge}
                      </div>
                      <div
                        className={`mt-0.5 text-xs font-medium ${
                          isPremiumTheme ? 'text-stone-200' : 'text-stone-700'
                        }`}
                      >
                        {p.tgPlaceholder}
                      </div>
                    </div>
                    <motion.span
                      whileHover={showMotion ? { scale: 1.04 } : undefined}
                      whileTap={showMotion ? { scale: 0.95 } : undefined}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 text-stone-950 px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      <Send size={12} />
                      <span>{p.tgBtn}</span>
                    </motion.span>
                  </motion.div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <MagneticPreviewBtn
                      label={isPremiumTheme ? p.customBtn : p.baseBtn}
                      showMotion={showMotion}
                      isPremiumTheme={isPremiumTheme}
                    />

                    {isBaseView ? (
                      <span className="text-[11px] text-stone-500">
                        {t.viewingBaseHint}
                      </span>
                    ) : (
                      showMotion && (
                        <motion.span
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-medium text-amber-200/90"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse" />
                         <span className="hidden sm:inline">
                        {lang === 'en'
                          ? 'Live UI · Hover menu, cards & CTA'
                          : 'Live UI · Наведите на меню, карточки и кнопку'}
                      </span>
                      <span className="sm:hidden">
                        {lang === 'en'
                          ? 'Live UI · Tap cards & button'
                          : 'Live UI · Нажмите на карточки и кнопку'}
                      </span>
                    </motion.span>
                  )
                )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Что уже входит в базовый сайт */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0e12]/80 backdrop-blur-xl p-4 sm:p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400 mb-2.5">
              {t.baseIncludedTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {t.baseIncluded.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs text-stone-300 leading-snug"
                >
                  <Check size={14} className="text-amber-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ПРАВАЯ ЧАСТЬ: Тумблеры опций + смета + кнопка Telegram */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0d0e12]/85 backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            {t.addons.map((addon) => {
              const isOn = selected[addon.id];
              const Icon = addon.icon;
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  className={`w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isOn
                      ? 'border-amber-300/50 bg-amber-300/[0.08]'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                        isOn
                          ? 'border-amber-300/40 bg-amber-300/15 text-amber-200'
                          : 'border-white/10 bg-white/[0.04] text-stone-400'
                      }`}
                    >
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-white leading-tight">
                        {addon.title}
                      </div>
                      <p className="mt-1 text-[11px] text-stone-400 leading-snug">
                        {addon.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span
                      className={`font-mono text-[11px] font-bold whitespace-nowrap ${
                        isOn ? 'text-amber-200' : 'text-stone-400'
                      }`}
                    >
                      +{t.currency(addon.price)}
                    </span>
                    <span
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        isOn ? 'bg-amber-300' : 'bg-white/15'
                      }`}
                    >
                      <span
                        className="inline-block h-3.5 w-3.5 rounded-full bg-stone-950 transition-transform"
                        style={{
                          transform: isOn ? 'translateX(18px)' : 'translateX(3px)'
                        }}
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Итог и кнопка в Telegram */}
          <div className="border-t border-white/10 pt-4 space-y-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                  {t.totalLabel}
                </div>
                <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {lang === 'ru' ? `от ${totalFormatted}` : `from ${totalFormatted}`}
                </div>
                {activeAddons.length === 0 && (
                  <p className="text-[11px] text-stone-500 mt-0.5">{t.baseOnlyNote}</p>
                )}
              </div>

              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                  {t.termLabel}
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-stone-300">
                  {minDays}–{maxDays} {t.daysUnit}
                </div>
              </div>
            </div>

            <a
              href={tgLinkWithPreset}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-stone-100 hover:bg-amber-200 text-stone-950 px-5 py-3.5 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{t.ctaLabel}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}