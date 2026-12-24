import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { ProcessAndFaq } from './components/ProcessAndFaq';
import {
  ArrowUpRight,
  Code2,
  Send,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Menu,
  X,
  Copy,
  Check
} from 'lucide-react';

const SiteBuilder = lazy(() =>
  import('./components/SiteBuilder').then((m) => ({ default: m.SiteBuilder }))
);

// ============================================================================
// ХУК: УЧЁТ НАСТРОЙКИ УМЕНЬШЕНИЯ ДВИЖЕНИЯ В ОС
// ============================================================================
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

// ============================================================================
// 1. ПРОФИЛЬ И КОНТАКТЫ
// ============================================================================
const PROFILE = {
  brand: 'WEB / 3D / BOTS',
  handle: '@Gift_Web_lab',
  avatarUrl: '/avatar.webp',
  telegramUrl: 'https://t.me/Gift_Web_lab',
  githubUrl: 'https://github.com/gift0723gift-cloud'
};

// ============================================================================
// 2. ЖИВЫЕ ПРОЕКТЫ (ДОБАВЛЯЙ НОВЫЕ СЮДА — 3D-СФЕРА ПОДХВАТИТ АВТОМАТИЧЕСКИ)
// ============================================================================
const PROJECTS = [
  {
    id: 'aether',
    label: 'Aether UI',
    art: 'flare',
    posterSrc: '/previews/aether.webp',
    videoSrc: '/previews/aether.mp4',
    demoUrl: 'https://aether-kinetic-five.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/aether-kinetic',
    ru: {
      demoUrl: 'https://aether-kinetic-five.vercel.app/?lang=ru',
      title: 'Промо-сайт Aether',
      category: 'Анимации интерфейса и SVG',
      summary:
        'Продуктовый сайт с плавной реакцией на прокрутку и курсор. Выделяет компанию среди типовых шаблонов и удерживает внимание на ключевых экранах.',
      stack: 'React / Motion / Anime.js'
    },
    en: {
      demoUrl: 'https://aether-kinetic-five.vercel.app',
      title: 'Aether Product Site',
      category: 'UI Motion & SVG',
      summary:
        'Product landing page with smooth scroll and pointer physics. Helps teams stand out from rigid templates and keep attention on key screens.',
      stack: 'React / Motion / Anime.js'
    }
  },
  {
    id: 'prism',
    label: 'Prism 3D',
    art: 'ring',
    posterSrc: '/previews/prism.webp',
    videoSrc: '/previews/prism.mp4',
    demoUrl: 'https://prism-3d-nine.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/prism-3d',
    ru: {
     demoUrl: 'https://prism-3d-nine.vercel.app/?lang=ru',
      title: '3D-витрина Prism',
      category: '3D-графика в браузере',
      summary:
        'Интерактивная WebGL-сцена с объёмной геометрией и 2 200 частицами. Работает прямо в браузере без тяжёлых загрузок и подходит для главных экранов.',
      stack: 'Three.js / WebGL / React'
    },
    en: {
      demoUrl: 'https://prism-3d-nine.vercel.app',
      title: 'Prism 3D Showcase',
      category: 'Browser WebGL & Particles',
      summary:
        'Interactive WebGL scene with live geometry switching and 2,200 GPU particles. Runs directly in the browser for product demos and hero sections.',
      stack: 'Three.js / WebGL / React'
    }
  },
  {
    id: 'renovcalc',
    label: 'RenovCalc',
    art: 'amberMonolith',
    posterSrc: '/previews/renovcalc.webp',
    videoSrc: '/previews/renovcalc.mp4',
    demoUrl: 'https://renovcalc-demo.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/renovcalc-demo',
   ru: {
  demoUrl: 'https://renovcalc-demo.vercel.app/?lang=ru',
      title: 'Веб-инструмент RenovCalc',
      category: 'Интерактивный расчёт для бизнеса',
      summary:
        'Пошаговый сервис оценки ремонта из 7 экранов. Переводит сложный прайс в понятный сценарий и даёт менеджеру заявку с готовыми параметрами объекта.',
      stack: 'React / Vite / Tailwind CSS'
    },
    en: {
      demoUrl: 'https://renovcalc-demo.vercel.app',
      title: 'RenovCalc Estimator',
      category: 'Interactive Business Tool',
      summary:
        '7-step estimation workflow that turns complex pricing into a guided flow, delivering warm client requests with exact project parameters.',
      stack: 'React / Vite / Tailwind CSS'
    }
  },
  {
    id: 'fintrack',
    label: 'FinTrack',
    art: 'orb',
    posterSrc: '/previews/fintrack.webp',
    videoSrc: '/previews/fintrack.mp4',
    demoUrl: 'https://fintrack-simulator.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/fintrack-simulator',
    ru: {
      demoUrl: 'https://fintrack-simulator.vercel.app/?lang=ru',
      title: 'Финансовая панель FinTrack',
      category: 'Веб-приложение и аналитика',
      summary:
        'Рабочий интерфейс для контроля денежных потоков и лимитов по категориям. Показывает, как превратить громоздкие таблицы в наглядный инструмент.',
      stack: 'React / State Logic / UI'
    },
    en: {
      demoUrl: 'https://fintrack-simulator.vercel.app',
      title: 'FinTrack Dashboard',
      category: 'Web App & Analytics',
      summary:
        'Clean workspace for monitoring cash flow and category budgets in real time. Turns dense spreadsheets into a clear everyday tool.',
      stack: 'React / State Logic / UI'
    }
  },
  {
    id: 'focuscanvas',
    label: 'FocusCanvas',
    art: 'prismGlass',
    posterSrc: '/previews/focuscanvas.webp',
    videoSrc: '/previews/focuscanvas.mp4',
    demoUrl: 'https://focuscanvas-demo.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/focuscanvas-demo',
    ru: {
      demoUrl: 'https://focuscanvas-demo.vercel.app/?lang=ru',
      title: 'Рабочая доска FocusCanvas',
      category: 'Интерфейс веб-сервиса',
      summary:
        'Быстрый планировщик задач и проектов без визуального перегруза. Адаптивная сетка и мгновенное переключение статусов на компьютере и телефоне.',
      stack: 'React / Responsive UI'
    },
    en: {
      demoUrl: 'https://focuscanvas-demo.vercel.app',
      title: 'FocusCanvas Board',
      category: 'Productivity Workspace',
      summary:
        'Fast, distraction-free workspace for daily tasks and project tracking with responsive controls across desktop and mobile.',
      stack: 'React / Responsive UI'
    }
  }
];

// ============================================================================
// ВИДЕО-ПРЕВЬЮ: ИГРАЕТ ТОЛЬКО ПОКА СЕКЦИЯ В КАДРЕ (24 FPS + ПАУЗА ОФФСКРИН)
// ============================================================================
function PreviewVideo({ src, isPlaying, onFirstFrame, onError }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const hasPaintedRef = useRef(false);
  const onFirstFrameRef = useRef(onFirstFrame);
  onFirstFrameRef.current = onFirstFrame;

  useEffect(() => {
    hasPaintedRef.current = false;
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let lastDraw = 0;

    const drawFrame = () => {
      if (video.readyState < 2 || video.videoWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const vw = video.videoWidth;
      const vh = video.videoHeight;

      const scale = Math.max(cw / vw, ch / vh);
      const sw = cw / scale;
      const sh = ch / scale;
      const sx = (vw - sw) / 2;
      const sy = (vh - sh) / 2;

      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, cw, ch);
      if (!hasPaintedRef.current) {
        hasPaintedRef.current = true;
        onFirstFrameRef.current?.();
      }
    };

    const handleReady = () => {
      if (!isPlaying && video.currentTime < 0.1 && video.duration > 0.3) {
        video.currentTime = 0.2;
      } else {
        drawFrame();
      }
    };

    const handleSeeked = () => drawFrame();

    video.muted = true;
    video.addEventListener('loadeddata', handleReady);
    video.addEventListener('canplay', handleReady);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 2) {
      drawFrame();
    }

    if (isPlaying) {
      video.play().catch(() => {});
      const loop = (now) => {
        if (!document.hidden && now - lastDraw >= 42) {
          lastDraw = now;
          drawFrame();
        }
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    } else {
      video.pause();
    }

    return () => {
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('canplay', handleReady);
      video.removeEventListener('seeked', handleSeeked);
      if (animId !== null) cancelAnimationFrame(animId);
      video.pause();
    };
  }, [src, isPlaying]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="auto"
        onError={onError}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className="absolute top-0 left-0 w-px h-px opacity-[0.01] pointer-events-none"
      />
      <canvas
        ref={canvasRef}
        width={360}
        height={480}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
    </>
  );
}

const COPY = {
  ru: {
    navWork: 'Проекты',
    navPricing: 'Цены',
    navScope: 'Направления',
    navContact: 'Telegram',
    openMenu: 'Открыть меню навигации',
    closeMenu: 'Закрыть меню навигации',
    portraitAlt: 'Портрет веб-разработчика',
    heroTitle1: 'Сайты, веб-инструменты',
    heroTitle2: 'и автоматизация для бизнеса.',
    heroSub:
      'Собираю быстрые промо-сайты с живой анимацией и 3D-графикой, удобные веб-сервисы под задачи компании и Telegram-ботов с выгрузкой заявок в Google Таблицы.',
    ctaWork: 'Смотреть проекты',
    ctaTg: 'Написать в Telegram',
    workTitle: 'Живые проекты',
    workHint: 'Поведите курсором или свайпните сферу, чтобы выбрать проект',
    prevProject: 'Предыдущий проект',
    nextProject: 'Следующий проект',
    openSite: 'Открыть сайт',
    openCode: 'GitHub',
    scopeTitle: 'Направления работы',
    capabilities: [
      {
        id: 'promo',
        title: 'Промо-сайты и лендинги с нестандартной анимацией',
        stack: 'React / Vite / Motion / Anime.js',
        detail:
          'Проектирую живые сайты, которые плавно работают на 60 FPS, корректно открываются на телефонах и не выглядят как потоковый конструктор.'
      },
      {
        id: '3d',
        title: 'Интерактивная 3D-графика прямо в браузере',
        stack: 'Three.js / WebGL',
        detail:
          'Встраиваю лёгкие 3D-объекты, системы частиц и фоновые шейдеры для презентации продуктов, технологичных брендов и главных экранов.'
      },
      {
        id: 'tools',
        title: 'Веб-инструменты для бизнеса и личные кабинеты',
        stack: 'React / Tailwind CSS / Supabase',
        detail:
          'Интерактивные расчётчики стоимости, финансовые панели, планировщики и внутренние веб-приложения под конкретные процессы компании.'
      },
      {
        id: 'bots',
        title: 'Telegram-боты и интеграция с Google Таблицами',
        stack: 'Telegram Bot API / Google Apps Script / Sheets',
        detail:
          'Боты для приёма заявок с сайта, учёта финансов по проектам и автоматического заполнения отчётов в Google Таблицах без участия менеджера.'
      }
    ],
    footerTitle: 'Есть идея проекта или задача по сайту?',
    footerText:
      'Напишите в Telegram в свободной форме: что нужно сделать, какие есть примеры или сроки. Отвечаю лично.',
    footerBtn: 'Написать в Telegram',
    copiedLabel: 'Скопировано',
    copyHandleAria: 'Скопировать ник в Telegram'
  },
  en: {
    navWork: 'Projects',
    navPricing: 'Pricing',
    navScope: 'Capabilities',
    navContact: 'Telegram',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    portraitAlt: 'Web developer portrait',
    heroTitle1: 'Websites, business tools,',
    heroTitle2: 'and workflow automation.',
    heroSub:
      'I build fast animated websites and browser 3D scenes, custom web tools for daily business tasks, and Telegram bots synced with Google Sheets.',
    ctaWork: 'Explore Projects',
    ctaTg: 'Message on Telegram',
    workTitle: 'Live Projects',
    workHint: 'Move cursor or swipe the sphere to inspect each project',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    openSite: 'Open Live Site',
    openCode: 'GitHub',
    scopeTitle: 'What I build',
    capabilities: [
      {
        id: 'promo',
        title: 'Animated Product Sites & Custom Landing Pages',
        stack: 'React / Vite / Motion / Anime.js',
        detail:
          'Responsive sites with smooth 60 FPS transitions, scroll choreography, and SVG animation instead of generic templates.'
      },
      {
        id: '3d',
        title: 'Browser 3D Showcases & Interactive Backgrounds',
        stack: 'Three.js / WebGL',
        detail:
          'Lightweight WebGL models, particle fields, and reactive surfaces built to load fast on desktop and mobile browsers.'
      },
      {
        id: 'tools',
        title: 'Custom Business Web Tools & Dashboards',
        stack: 'React / Tailwind CSS / Supabase',
        detail:
          'Interactive pricing estimators, financial trackers, and internal workspaces tailored to real company workflows.'
      },
      {
        id: 'bots',
        title: 'Telegram Bots & Google Sheets Automation',
        stack: 'Telegram Bot API / Google Apps Script / Sheets',
        detail:
          'Automated lead delivery from websites, project expense tracking bots, and instant spreadsheet logging.'
      }
    ],
    footerTitle: 'Have a website or web tool in mind?',
    footerText:
      'Send a quick message on Telegram with your idea or reference links. You talk directly to the developer building it.',
    footerBtn: 'Message on Telegram',
    copiedLabel: 'Copied',
    copyHandleAria: 'Copy Telegram handle'
  }
};

// ============================================================================
// 1. ДИНАМИЧНЫЙ 3D-ФОН THREE.JS (УЧИТЫВАЕТ prefers-reduced-motion)
// ============================================================================
function DynamicWaveCanvas({ reducedMotion }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 3.4, 8.8);
    camera.lookAt(0, -0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;
    const cols = isMobile ? 34 : 64;
    const rows = isMobile ? 22 : 38;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const spacingX = 0.4;
    const spacingZ = 0.4;
    const baseColor = new THREE.Color('#6b6661');
    const crestColor = new THREE.Color('#e0a66c');
    const hotColor = new THREE.Color('#fff2dc');

    let i = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        positions[i * 3] = (ix - cols / 2) * spacingX;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (iz - rows / 2) * spacingZ;

        colors[i * 3] = baseColor.r;
        colors[i * 3 + 1] = baseColor.g;
        colors[i * 3 + 2] = baseColor.b;
        i++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.056,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });

    const points = new THREE.Points(geometry, material);
    points.position.y = -1.5;
    scene.add(points);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    const tempColor = new THREE.Color();

    const renderWaveFrame = (t, usePointer) => {
      const cursorWorldX = usePointer ? smoothMouseX * 8.5 : 999;
      const cursorWorldZ = usePointer ? smoothMouseY * 5.2 : 999;

      const posAttr = geometry.attributes.position;
      const colAttr = geometry.attributes.color;

      let idx = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const x = posAttr.array[idx * 3];
          const z = posAttr.array[idx * 3 + 2];

          const swell =
            Math.sin(x * 0.45 + t) * 0.48 +
            Math.cos(z * 0.52 + t * 0.9) * 0.38 +
            Math.sin((x - z) * 0.3 + t * 1.15) * 0.24;

          const dx = x - cursorWorldX;
          const dz = z - cursorWorldZ;
          const distSq = dx * dx + dz * dz;
          const cursorLift = usePointer ? Math.exp(-distSq * 0.14) * 1.25 : 0;

          posAttr.array[idx * 3 + 1] = swell + cursorLift;

          const heightMix = Math.min(1, Math.max(0, (swell + 0.85) / 1.7));
          tempColor.copy(baseColor).lerp(crestColor, heightMix * 0.85);
          if (cursorLift > 0.05) {
            tempColor.lerp(hotColor, Math.min(1, cursorLift * 0.75));
          }

          colAttr.array[idx * 3] = tempColor.r;
          colAttr.array[idx * 3 + 1] = tempColor.g;
          colAttr.array[idx * 3 + 2] = tempColor.b;
          idx++;
        }
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reducedMotion) renderWaveFrame(0.6, false);
    };

    window.addEventListener('resize', onResize);

    if (reducedMotion) {
      renderWaveFrame(0.6, false);
      return () => {
        window.removeEventListener('resize', onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    const updatePointer = (clientX, clientY) => {
      targetMouseX = (clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (clientY / window.innerHeight - 0.5) * 2;
    };

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchUpdate = (e) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchUpdate, { passive: true });
    window.addEventListener('touchmove', onTouchUpdate, { passive: true });

    const startTime = performance.now();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (document.hidden) return;
      const t = ((performance.now() - startTime) / 1000) * 1.35;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.07;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.07;

      points.rotation.y += (smoothMouseX * 0.22 - points.rotation.y) * 0.05;
      points.rotation.x += (smoothMouseY * 0.11 - points.rotation.x) * 0.05;

      renderWaveFrame(t, true);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchUpdate);
      window.removeEventListener('touchmove', onTouchUpdate);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
}
// ============================================================================
// 2. ПОРТРЕТ (С ЧИСТЫМ FALLBACK И УЧЁТОМ REDUCED MOTION)
// ============================================================================
function SeamlessPortrait({ avatarUrl, alt, reducedMotion }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[400px] select-none"
    >
      {/* Слой 1: плавное растворение нижней границы (шея и плечи уходят в темноту) */}
      <div
        className="relative aspect-[4/4.4] w-full overflow-hidden"
        style={
          !imgError
            ? {
                WebkitMaskImage:
                  'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.55) 78%, transparent 98%)',
                maskImage:
                  'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.55) 78%, transparent 98%)'
              }
            : undefined
        }
      >
        {/* Слой 2: мягкий вертикальный овал по центру лица без жёсткой круглой кромки */}
        <div
          className="h-full w-full"
          style={
            !imgError
              ? {
                  WebkitMaskImage:
                    'radial-gradient(ellipse 46% 52% at 50% 44%, #000 44%, rgba(0,0,0,0.68) 66%, rgba(0,0,0,0.18) 84%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 46% 52% at 50% 44%, #000 44%, rgba(0,0,0,0.68) 66%, rgba(0,0,0,0.18) 84%, transparent 100%)'
                }
              : undefined
          }
        >
          {!imgError ? (
            <img
              src={avatarUrl}
              alt={alt}
              width={400}
              height={440}
              fetchPriority="high"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top brightness-[0.9] contrast-[1.22]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#e0a66c]/25 bg-[#0d0e12]">
              <span className="font-mono text-4xl font-bold tracking-widest text-[#e0a66c]">
                GW
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// 3. ВИЗУАЛ КАРТОЧКИ (ПОДЛОЖКА -> WEBP-ПОСТЕР -> ВИДЕО НА ПК)
// ============================================================================
function StudioCardVisual({
  art,
  posterSrc,
  videoSrc,
  label,
  isSelected,
  canUseVideo,
  isPlaying
}) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);

  return (
    <div className="relative w-full h-full bg-[#050608] overflow-hidden">
      {/* Слой 1: Стилизованная подложка (показывается, пока не загружен постер или если его нет) */}
      {art === 'ring' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#06090c] via-[#1a0f07] to-[#b85a1c]" />
          <div className="absolute bottom-0 inset-x-0 h-[44%] bg-gradient-to-t from-[#d9742b]/85 via-[#8c3d12]/40 to-transparent" />
          <svg viewBox="0 0 180 240" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <ellipse cx="90" cy="128" rx="48" ry="24" fill="none" stroke="#fff4e0" strokeWidth="4.5" opacity="0.92" />
            <ellipse cx="90" cy="128" rx="48" ry="24" fill="none" stroke="#e0a66c" strokeWidth="12" opacity="0.24" />
            <circle cx="54" cy="113" r="4" fill="#ffffff" />
          </svg>
        </>
      )}

      {art === 'flare' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e191e] via-[#070a0d] to-[#17110d]" />
          <div className="absolute top-[36%] left-[20%] w-32 h-24 rounded-full bg-white/80 blur-2xl" />
          <div className="absolute top-[42%] left-[10%] w-40 h-10 bg-gradient-to-r from-transparent via-[#f0c896]/90 to-transparent -rotate-12 blur-md" />
          <div className="absolute inset-x-4 bottom-8 h-[1px] bg-gradient-to-r from-transparent via-[#e0a66c]/50 to-transparent" />
        </>
      )}

      {art === 'amberMonolith' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#07151b] via-[#0e1418] to-[#040608]" />
          <div className="absolute top-[22%] right-[12%] w-28 h-40 rounded-lg bg-gradient-to-tr from-[#b56327] via-[#e0a66c] to-[#f8dec0] opacity-90 blur-[2px]" />
          <div className="absolute top-[22%] left-[18%] w-20 h-40 rounded-lg bg-gradient-to-b from-[#16272e] to-[#06090c] border-r border-[#e0a66c]/40" />
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-black via-black/90 to-transparent" />
        </>
      )}

      {art === 'orb' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#08131a] via-[#0a0c10] to-[#1f1308]" />
          <div className="absolute top-[34%] left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-tr from-[#090c10] via-[#38bdf8]/40 to-[#fff6e5] shadow-[0_0_45px_rgba(56,189,248,0.4)]" />
          <div className="absolute top-[39%] left-[56%] w-6 h-6 rounded-full bg-white blur-[4px]" />
        </>
      )}

      {art === 'prismGlass' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e1418] via-[#090a0d] to-[#1d140e]" />
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-24 h-36 rounded-2xl border border-white/25 bg-gradient-to-br from-white/25 via-white/5 to-transparent backdrop-blur-md rotate-6 shadow-[0_0_40px_rgba(255,255,255,0.12)]" />
          <div className="absolute bottom-[24%] left-[25%] w-16 h-16 rounded-full bg-[#e0a66c]/35 blur-xl" />
        </>
      )}

      {!['ring', 'flare', 'amberMonolith', 'orb', 'prismGlass'].includes(art) && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#17120e] via-[#0b0c10] to-[#070709]" />
      )}

      {/* Слой 2: Реальный WebP-постер проекта (работает на мобильных и как превью до старта видео на ПК) */}
      {posterSrc && !posterFailed && (
        <img
          src={posterSrc}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setPosterFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top pointer-events-none"
        />
      )}

      {/* Слой 3: Живое MP4-видео на десктопе */}
      {videoSrc && canUseVideo && !videoFailed && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            hasFrame ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <PreviewVideo
            src={videoSrc}
            isPlaying={isPlaying}
            onFirstFrame={() => setHasFrame(true)}
            onError={() => setVideoFailed(true)}
          />
        </div>
      )}

      {/* Слой 4: Подпись карточки */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-2.5 sm:px-3 py-2 sm:py-2.5 flex items-center justify-between gap-1">
        <span className="font-mono text-[9px] sm:text-[10px] tracking-wider sm:tracking-widest uppercase text-stone-100 truncate">
          {label}
        </span>
        {isSelected && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a66c]" />}
      </div>
    </div>
  );
}

// ============================================================================
// 4. ВРАЩАЮЩАЯСЯ 3D-СФЕРА (НАПРЯМУЮ ИЗ PROJECTS, ПАУЗА ВНЕ ЭКРАНА)
// ============================================================================
function getSpherePosition(index, total, radius) {
  if (total <= 1) return { x: 0, y: 0, z: radius };

  if (total <= 6) {
    const angle = (index / total) * Math.PI * 2;
    const tiltY = Math.sin(angle * 2) * (radius * 0.36);
    return {
      x: Math.sin(angle) * (radius * 1.12),
      y: tiltY,
      z: Math.cos(angle) * (radius * 1.12)
    };
  }

  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi) * 0.88,
    z: radius * Math.sin(phi) * Math.sin(theta)
  };
}

function DepthOfFieldGallery({ lang, t, reducedMotion }) {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const stageRef = useRef(null);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const viewportWidthRef = useRef(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const stateRef = useRef({
    rotY: 0,
    rotX: 0.1,
    pointerX: 0,
    pointerY: 0,
    pointerInside: false,
    hoveredCard: -1,
    focusTargetRotY: null,
    touchStartX: null,
    touchStartY: null,
    isHorizontalDrag: false,
    dragDist: 0,
    touchVelY: 0
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      viewportWidthRef.current = window.innerWidth;
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const layoutCards = () => {
    const s = stateRef.current;
    const isMobile = viewportWidthRef.current < 640;
    const radius = isMobile ? 90 : 220;
    const focal = isMobile ? 540 : 780;

    const cosY = Math.cos(s.rotY);
    const sinY = Math.sin(s.rotY);
    const cosX = Math.cos(s.rotX);
    const sinX = Math.sin(s.rotX);

    for (let i = 0; i < PROJECTS.length; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      const pos = getSpherePosition(i, PROJECTS.length, radius);
      const x1 = pos.x * cosY + pos.z * sinY;
      const z1 = -pos.x * sinY + pos.z * cosY;
      const y2 = pos.y * cosX - z1 * sinX;
      const z2 = pos.y * sinX + z1 * cosX;

      const pScale = focal / (focal - z2);
      const screenX = x1 * pScale;
      const screenY = y2 * pScale;

      const maxR = radius * 1.15;
      const depthNorm = Math.max(0, Math.min(1, (maxR - z2) / (maxR * 2)));
      const isHovered = s.hoveredCard === i;
      const blurPx = isHovered ? 0 : Math.pow(depthNorm, 1.35) * 6.5;
      const opacity = isHovered
        ? 1
        : Math.max(0.22, 1 - Math.pow(depthNorm, 1.15) * 0.78);
      const brightness = isHovered
        ? 1.1
        : Math.max(0.38, 1.06 - depthNorm * 0.66);
      const hoverScale = isHovered ? 1.06 : 1;

      el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(
        1
      )}px, 0) scale(${(pScale * hoverScale).toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = `blur(${blurPx.toFixed(1)}px) brightness(${brightness.toFixed(2)})`;
      el.style.zIndex = String(Math.round(z2 + 500));
    }
  };

  const focusCard = (cardIdx) => {
    const isMobile = viewportWidthRef.current < 640;
    const radius = isMobile ? 90 : 220;
    const targetPos = getSpherePosition(cardIdx, PROJECTS.length, radius);
    const targetAngle = -Math.atan2(targetPos.x, targetPos.z);

    if (reducedMotion) {
      stateRef.current.rotY = targetAngle;
      stateRef.current.focusTargetRotY = null;
      layoutCards();
    } else {
      stateRef.current.focusTargetRotY = targetAngle;
    }
  };

  useEffect(() => {
    layoutCards();

    if (!isVisible || reducedMotion) return;

    let frameId;
    const tick = () => {
      frameId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const s = stateRef.current;

      if (s.focusTargetRotY !== null) {
        let diff = (s.focusTargetRotY - s.rotY) % (Math.PI * 2);
        if (diff > Math.PI) diff -= Math.PI * 2;
        if (diff < -Math.PI) diff += Math.PI * 2;
        s.rotY += diff * 0.085;
        if (Math.abs(diff) < 0.012) {
          s.focusTargetRotY = null;
        }
      } else {
        const hoverBrake = s.hoveredCard !== -1 ? 0.14 : 1;
        const baseSpin = 0.004;
        const cursorSteer = s.pointerInside ? s.pointerX * 0.017 : 0;
        const dragPause = s.isHorizontalDrag ? 0 : 1;
        s.rotY += (baseSpin + cursorSteer) * hoverBrake * dragPause + s.touchVelY;
        s.touchVelY *= s.isHorizontalDrag ? 0.72 : 0.95;
        if (Math.abs(s.touchVelY) < 0.0002) s.touchVelY = 0;
      }

      const targetRotX = s.pointerInside ? -s.pointerY * 0.32 : 0.1;
      s.rotX += (targetRotX - s.rotX) * 0.06;

      layoutCards();
    };

    tick();
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, reducedMotion]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stateRef.current.pointerX = nx;
    stateRef.current.pointerY = ny;
    stateRef.current.pointerInside = true;
  };

  const handleMouseLeave = () => {
    stateRef.current.pointerInside = false;
    stateRef.current.pointerX = 0;
    stateRef.current.pointerY = 0;
    stateRef.current.hoveredCard = -1;
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      const s = stateRef.current;
      s.touchStartX = e.touches[0].clientX;
      s.touchStartY = e.touches[0].clientY;
      s.isHorizontalDrag = false;
      s.dragDist = 0;
      s.focusTargetRotY = null;
      s.touchVelY = 0;
    }
  };

  const handleTouchMove = (e) => {
    const s = stateRef.current;
    if (s.touchStartX === null || e.touches.length !== 1) return;
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    const dx = x - s.touchStartX;
    const dy = y - s.touchStartY;

    if (!s.isHorizontalDrag && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 4) {
      s.isHorizontalDrag = true;
    }

    if (s.isHorizontalDrag) {
      s.rotY += dx * 0.012;
      s.touchVelY = Math.max(-0.14, Math.min(0.14, dx * 0.0085));
      s.dragDist += Math.abs(dx);
      if (reducedMotion) layoutCards();
    }

    s.touchStartX = x;
    s.touchStartY = y;
  };

  const handleTouchEnd = () => {
    const s = stateRef.current;
    s.touchStartX = null;
    s.touchStartY = null;
    s.isHorizontalDrag = false;
  };

  const activeProjectIndex = PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const safeIndex = activeProjectIndex >= 0 ? activeProjectIndex : 0;
  const activeProject = PROJECTS[safeIndex];
  const activeInfo = activeProject[lang];
  const activeDemoUrl = activeInfo.demoUrl || activeProject.demoUrl;
  const formattedIndex = String(safeIndex + 1).padStart(2, '0');
  const formattedTotal = String(PROJECTS.length).padStart(2, '0');

  const selectProjectByIndex = (idx) => {
    const wrapped = (idx + PROJECTS.length) % PROJECTS.length;
    const proj = PROJECTS[wrapped];
    setSelectedProjectId(proj.id);
    focusCard(wrapped);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-7 overflow-x-clip"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          {t.workTitle}
        </h2>
        <p className="text-xs sm:text-sm text-stone-400">{t.workHint}</p>
      </div>

      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="relative h-[340px] sm:h-[520px] w-full flex items-center justify-center select-none overflow-x-clip touch-pan-y"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(224,166,108,0.12) 0%, transparent 65%)'
          }}
        />

        <div className="relative w-full h-full flex items-center justify-center">
          {PROJECTS.map((project, idx) => {
            const isSelected = project.id === selectedProjectId;
            return (
              <button
                key={project.id}
                type="button"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                aria-label={project[lang].title}
                aria-pressed={isSelected}
                onMouseEnter={() => {
                  stateRef.current.hoveredCard = idx;
                }}
                onMouseLeave={() => {
                  if (stateRef.current.hoveredCard === idx) {
                    stateRef.current.hoveredCard = -1;
                  }
                }}
                onFocus={() => {
                  setSelectedProjectId(project.id);
                  focusCard(idx);
                }}
                onClick={() => {
                  if (stateRef.current.dragDist > 10) {
                    stateRef.current.dragDist = 0;
                    return;
                  }
                  setSelectedProjectId(project.id);
                  focusCard(idx);
                }}
                className={`absolute w-[112px] h-[150px] sm:w-[192px] sm:h-[256px] rounded-2xl overflow-hidden text-left shadow-[0_24px_50px_rgba(0,0,0,0.85)] cursor-pointer border transition-colors ${
                  isSelected
                    ? 'border-[#e0a66c]/80'
                    : 'border-white/[0.1] hover:border-white/40'
                }`}
              >
                <StudioCardVisual
                  art={project.art}
                  posterSrc={project.posterSrc || null}
                  videoSrc={project.videoSrc || null}
                  label={project.label}
                  isSelected={isSelected}
                  canUseVideo={isDesktop}
                  isPlaying={isVisible && isDesktop && !reducedMotion}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d0e12]/85 backdrop-blur-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#e0a66c] font-semibold tabular-nums">
              {formattedIndex} / {formattedTotal}
            </span>
            <span className="font-mono text-xs text-stone-400">
              {activeInfo.category}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeProject.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeInfo.title}
              </h3>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {activeInfo.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => selectProjectByIndex(safeIndex - 1)}
              aria-label={t.prevProject}
              className="h-11 w-11 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center px-1">
              {PROJECTS.map((p, idx) => {
                const isActive = p.id === selectedProjectId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectProjectByIndex(idx)}
                    aria-label={p[lang].title}
                    aria-pressed={isActive}
                    className="h-11 min-w-[28px] sm:min-w-[32px] flex items-center justify-center cursor-pointer group"
                  >
                    <span
                      className={`h-2 rounded-full transition-all ${
                        isActive
                          ? 'w-6 bg-[#e0a66c]'
                          : 'w-2 bg-white/25 group-hover:bg-white/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => selectProjectByIndex(safeIndex + 1)}
              aria-label={t.nextProject}
              className="h-11 w-11 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={activeDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 hover:bg-[#f0c896] text-stone-950 px-5 py-3 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{t.openSite}</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-white/40 text-stone-200 px-4 py-3 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Code2 size={15} />
              <span>{t.openCode}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Все проекты в DOM для поисковых систем */}
      <div className="sr-only">
        {PROJECTS.map((proj) => (
          <article key={proj.id}>
            <h3>{proj[lang].title}</h3>
            <p>
              {proj[lang].category} — {proj[lang].summary}
            </p>
            <p>{proj[lang].stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ============================================================================
// ГЛАВНЫЙ КОМПОНЕНТ ПОРТФОЛИО
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('ru');
  const [openCap, setOpenCap] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('work');
  const [copiedHandle, setCopiedHandle] = useState(false);

  const headerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const t = COPY[lang];

  // Синхронизируем <html lang="..."> при переключении RU / EN
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Закрытие мобильного меню по Escape, клику вне шапки и ресайзу на десктоп
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  // Подсветка активного пункта меню при прокрутке
  useEffect(() => {
    const ids = ['work', 'pricing', 'scope', 'faq'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.handle);
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      window.open(PROFILE.telegramUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const navItems = [
    { id: 'work', href: '#work', label: t.navWork },
    { id: 'pricing', href: '#pricing', label: t.navPricing },
    { id: 'scope', href: '#scope', label: t.navScope },
    { id: 'faq', href: '#faq', label: 'FAQ' }
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-stone-100 relative overflow-x-clip">
      <DynamicWaveCanvas reducedMotion={reducedMotion} />

      {/* Шапка */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/80 backdrop-blur-md"
      >
        <div className="mx-auto max-w-6xl px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-mono text-[11px] sm:text-sm font-semibold tracking-wider sm:tracking-widest text-stone-100 py-2"
          >
            {PROFILE.brand}
          </a>

          <nav
            aria-label={lang === 'ru' ? 'Основная навигация' : 'Main navigation'}
            className="hidden md:flex items-center gap-7 text-xs font-medium"
          >
            {navItems.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`py-2 transition-colors ${
                    isCurrent
                      ? 'text-[#f0c896]'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={lang === 'ru' ? 'Выбор языка' : 'Language switcher'}
              className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-[11px] font-mono"
            >
              {['ru', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className={`min-h-[34px] min-w-[30px] sm:min-w-[36px] rounded-full px-2 sm:px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-stone-100 text-stone-950 font-semibold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-stone-100 hover:bg-[#f0c896] text-stone-950 px-2.5 sm:px-4 min-h-[36px] sm:min-h-[38px] text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>{t.navContact}</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden h-11 w-11 shrink-0 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 flex items-center justify-center text-stone-200 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Мобильная навигация */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label={lang === 'ru' ? 'Мобильная навигация' : 'Mobile navigation'}
            className="md:hidden border-t border-white/[0.08] bg-[#070709]/95 px-4 py-3"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] flex items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#e0a66c]/15 text-[#f0c896]'
                      : 'text-stone-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} className="opacity-60" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="relative z-10 overflow-x-clip">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-20 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center overflow-x-clip">
          <div className="lg:col-span-7 space-y-6">
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              <span className="block">{t.heroTitle1}</span>
              <span className="block text-stone-400 pb-1">{t.heroTitle2}</span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              {t.heroSub}
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-stone-100 hover:bg-[#f0c896] text-stone-950 px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{t.ctaWork}</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-stone-200 px-6 py-3.5 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Send size={15} />
                <span>{t.ctaTg}</span>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <SeamlessPortrait
              avatarUrl={PROFILE.avatarUrl}
              alt={t.portraitAlt}
              reducedMotion={reducedMotion}
            />
          </div>
        </section>

        {/* 3D-СФЕРА ПРОЕКТОВ */}
        <DepthOfFieldGallery lang={lang} t={t} reducedMotion={reducedMotion} />

        {/* КОНСТРУКТОР ЦЕНЫ */}
        <Suspense
          fallback={
            <div
              id="pricing"
              className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center font-mono text-xs text-stone-400"
            >
              {lang === 'ru' ? 'Загрузка конструктора...' : 'Loading builder...'}
            </div>
          }
        >
          <SiteBuilder
            lang={lang}
            telegramUrl={PROFILE.telegramUrl}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        {/* НАПРАВЛЕНИЯ РАБОТЫ */}
        <section
          id="scope"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.scopeTitle}
          </h2>

          <div className="border-t border-white/10 divide-y divide-white/10">
            {t.capabilities.map((item, idx) => {
              const isOpen = openCap === idx;
              const panelId = `cap-panel-${item.id}`;
              return (
                <div key={item.id} className="py-4 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenCap(isOpen ? -1 : idx)}
                    className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span
                      className={`text-lg sm:text-2xl font-bold transition-colors ${
                        isOpen
                          ? 'text-[#f0c896]'
                          : 'text-stone-100 group-hover:text-[#f0c896]'
                      }`}
                    >
                      {item.title}
                    </span>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden md:inline-block font-mono text-xs text-stone-400">
                        {item.stack}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-9 w-9 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'border-[#e0a66c]/50 bg-[#e0a66c]/15 text-[#f0c896]'
                            : 'border-white/15 text-stone-300 group-hover:border-white/40'
                        }`}
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </div>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-3'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pr-4 max-w-2xl space-y-2">
                        <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
                          {item.detail}
                        </p>
                        <p className="md:hidden font-mono text-xs text-stone-400">
                          {item.stack}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <ProcessAndFaq lang={lang} telegramUrl={PROFILE.telegramUrl} />

        {/* FOOTER */}
        <footer id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-20">
          <div className="rounded-3xl border border-white/10 bg-[#0d0e12]/85 backdrop-blur-xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {t.footerTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
                {t.footerText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-stone-100 hover:bg-[#f0c896] text-stone-950 px-6 py-3.5 text-sm font-bold transition-colors"
              >
                <Send size={15} />
                <span>{t.footerBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyTelegram}
                aria-label={t.copyHandleAria}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-[#e0a66c]/60 text-stone-200 px-4 py-3.5 font-mono text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                {copiedHandle ? (
                  <>
                    <Check size={14} className="text-[#e0a66c]" />
                    <span className="text-[#f0c896]">{t.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-stone-400" />
                    <span>{PROFILE.handle}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/40 text-stone-200 px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                <Code2 size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}