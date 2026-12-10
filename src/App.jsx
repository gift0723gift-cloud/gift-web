import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Send,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react';

// ============================================================================
// 1. ПРОФИЛЬ И КОНТАКТЫ
// ============================================================================
const PROFILE = {
  brand: 'ANDREY / GIFT',
  avatarUrl: '/avatar.jpg',
  telegramUrl: 'https://t.me/Gift_Web_lab',
  githubUrl: 'https://github.com/gift0723gift-cloud'
};

// ============================================================================
// 2. 5 ЖИВЫХ ПРОЕКТОВ С РАЗДЕЛЬНЫМИ ССЫЛКАМИ RU / EN
// ============================================================================
const PROJECTS = [
  {
    id: 'aether',
    index: '01',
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
    index: '02',
    videoSrc: '/previews/prism.mp4',
    demoUrl: 'https://prism-3d-nine.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/prism-3d',
    ru: {
      demoUrl: 'https://prism-3d-nine.vercel.app',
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
    index: '03',
    videoSrc: '/previews/renovcalc.mp4',
    demoUrl: 'https://renovcalc-demo.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/renovcalc-demo',
    ru: {
      demoUrl: 'https://renovcalc-ru.vercel.app/',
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
    index: '04',
    videoSrc: '/previews/fintrack.mp4',
    demoUrl: 'https://fintrack-simulator.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/fintrack-simulator',
    ru: {
      demoUrl: 'https://fintrack-ru.vercel.app',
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
    index: '05',
    videoSrc: '/previews/focuscanvas.mp4',
    demoUrl: 'https://focuscanvas-demo.vercel.app',
    githubUrl: 'https://github.com/gift0723gift-cloud/focuscanvas-demo',
    ru: {
      demoUrl: 'https://focuscanvas-ru.vercel.app',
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

// 12 вертикальных карточек в 3D-облаке (раскрывают 5 проектов с разных ракурсов)
const GALLERY_CARDS = [
  { id: 'c1', projectId: 'prism', art: 'ring', label: 'Prism 3D', videoSrc: '/previews/prism.mp4' },
  { id: 'c2', projectId: 'aether', art: 'flare', label: 'Aether UI', videoSrc: '/previews/aether.mp4' },
  { id: 'c3', projectId: 'renovcalc', art: 'amberMonolith', label: 'RenovCalc', videoSrc: '/previews/renovcalc.mp4' },
  { id: 'c4', projectId: 'fintrack', art: 'orb', label: 'FinTrack', videoSrc: '/previews/fintrack.mp4' },
  { id: 'c5', projectId: 'focuscanvas', art: 'prismGlass', label: 'FocusCanvas', videoSrc: '/previews/focuscanvas.mp4' },
  { id: 'c6', projectId: 'aether', art: 'waveGrid', label: 'Aether Bento', videoSrc: '/previews/aether-2.mp4' },
  { id: 'c7', projectId: 'prism', art: 'crimsonGlow', label: 'Prism WebGL' },
  { id: 'c8', projectId: 'renovcalc', art: 'blueprint', label: 'RenovCalc UI' },
  { id: 'c9', projectId: 'fintrack', art: 'horizon', label: 'FinTrack Flow' },
  { id: 'c10', projectId: 'focuscanvas', art: 'chromeArc', label: 'FocusCanvas' },
  { id: 'c11', projectId: 'prism', art: 'nebula', label: 'Prism Core' },
  { id: 'c12', projectId: 'aether', art: 'circuit', label: 'Aether SVG' }
];

function PreviewVideo({ src }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let lastDraw = 0;

    video.muted = true;
    video.play().catch(() => {});

    const draw = (now) => {
      if (now - lastDraw >= 33 && video.readyState >= 2 && video.videoWidth > 0) {
        lastDraw = now;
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
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [src]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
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
    navScope: 'Направления',
    navContact: 'Telegram',
    eyebrow: 'Веб-разработка · Интерактивный UI · 3D и боты',
    heroTitle1: 'Сайты, веб-инструменты',
    heroTitle2: 'и автоматизация для бизнеса.',
    heroSub:
      'Собираю быстрые промо-сайты с живой анимацией и 3D-графикой, удобные веб-сервисы под задачи компании и Telegram-ботов с выгрузкой заявок в Google Таблицы.',
    ctaWork: 'Смотреть проекты',
    ctaTg: 'Написать в Telegram',
    workEyebrow: 'Интерактивная 3D-витрина',
    workTitle: 'Живые проекты',
    workHint: 'Поведите курсором или свайпните для вращения, переключите режим или кликните по карточке',
    openSite: 'Открыть сайт',
    openCode: 'GitHub',
    scopeEyebrow: 'Что именно делаю',
    scopeTitle: 'Направления работы',
    capabilities: [
      {
        num: '01',
        title: 'Промо-сайты и лендинги с нестандартной анимацией',
        stack: 'React / Vite / Motion / Anime.js',
        detail:
          'Проектирую живые сайты, которые плавно работают на 60 FPS, корректно открываются на телефонах и не выглядят как потоковый конструктор.'
      },
      {
        num: '02',
        title: 'Интерактивная 3D-графика прямо в браузере',
        stack: 'Three.js / WebGL',
        detail:
          'Встраиваю лёгкие 3D-объекты, системы частиц и фоновые шейдеры для презентации продуктов, технологичных брендов и главных экранов.'
      },
      {
        num: '03',
        title: 'Веб-инструменты для бизнеса и личные кабинеты',
        stack: 'React / Tailwind CSS / Supabase',
        detail:
          'Интерактивные расчётчики стоимости, финансовые панели, планировщики и внутренние веб-приложения под конкретные процессы компании.'
      },
      {
        num: '04',
        title: 'Telegram-боты и интеграция с Google Таблицами',
        stack: 'Telegram Bot API / Google Apps Script / Sheets',
        detail:
          'Боты для приёма заявок с сайта, учёта финансов по проектам и автоматического заполнения отчётов в Google Таблицах без участия менеджера.'
      }
    ],
    footerTitle: 'Есть идея проекта или задача по сайту?',
    footerText:
      'Напишите в Telegram в свободной форме: что нужно сделать, какие есть примеры или сроки. Отвечаю лично.',
    footerBtn: 'Написать в Telegram'
  },
  en: {
    navWork: 'Projects',
    navScope: 'Capabilities',
    navContact: 'Telegram',
    eyebrow: 'Web Development · Interactive UI · 3D & Bots',
    heroTitle1: 'Websites, business tools,',
    heroTitle2: 'and workflow automation.',
    heroSub:
      'I build fast animated websites and browser 3D scenes, custom web tools for daily business tasks, and Telegram bots synced with Google Sheets.',
    ctaWork: 'Explore Projects',
    ctaTg: 'Message on Telegram',
    workEyebrow: 'Interactive 3D Archive',
    workTitle: 'Live Projects',
    workHint: 'Move cursor or swipe to spin orbit, switch geometry mode, or click any card',
    openSite: 'Open Live Site',
    openCode: 'GitHub',
    scopeEyebrow: 'Scope & Stack',
    scopeTitle: 'What I build',
    capabilities: [
      {
        num: '01',
        title: 'Animated Product Sites & Custom Landing Pages',
        stack: 'React / Vite / Motion / Anime.js',
        detail:
          'Responsive sites with smooth 60 FPS transitions, scroll choreography, and SVG animation instead of generic templates.'
      },
      {
        num: '02',
        title: 'Browser 3D Showcases & Interactive Backgrounds',
        stack: 'Three.js / WebGL',
        detail:
          'Lightweight WebGL models, particle fields, and reactive surfaces built to load fast on desktop and mobile browsers.'
      },
      {
        num: '03',
        title: 'Custom Business Web Tools & Dashboards',
        stack: 'React / Tailwind CSS / Supabase',
        detail:
          'Interactive pricing estimators, financial trackers, and internal workspaces tailored to real company workflows.'
      },
      {
        num: '04',
        title: 'Telegram Bots & Google Sheets Automation',
        stack: 'Telegram Bot API / Google Apps Script / Sheets',
        detail:
          'Automated lead delivery from websites, project expense tracking bots, and instant spreadsheet logging.'
      }
    ],
    footerTitle: 'Have a website or web tool in mind?',
    footerText:
      'Send a quick message on Telegram with your idea or reference links. You talk directly to the developer building it.',
    footerBtn: 'Message on Telegram'
  }
};

// ============================================================================
// 1. ДИНАМИЧНЫЙ 3D-ФОН THREE.JS (АКТИВНЫЕ ВОЛНЫ + ПРИТЯЖЕНИЕ К КУРСОРУ И ПАЛЬЦУ)
// ============================================================================
function DynamicWaveCanvas({ waveRef }) {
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

    const cols = 64;
    const rows = 38;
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

    const updatePointer = (clientX, clientY) => {
      targetMouseX = (clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (clientY / window.innerHeight - 0.5) * 2;
    };

    const onPointerMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchUpdate = (e) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchUpdate, { passive: true });
    window.addEventListener('touchmove', onTouchUpdate, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId;
    const tempColor = new THREE.Color();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime() * 1.35;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.07;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.07;

      if (waveRef?.current) {
        waveRef.current.x = smoothMouseX;
        waveRef.current.y = smoothMouseY;
        waveRef.current.t = t;
      }

      const cursorWorldX = smoothMouseX * 8.5;
      const cursorWorldZ = smoothMouseY * 5.2;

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
          const cursorLift = Math.exp(-distSq * 0.14) * 1.25;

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

      points.rotation.y += (smoothMouseX * 0.22 - points.rotation.y) * 0.05;
      points.rotation.x += (smoothMouseY * 0.11 - points.rotation.x) * 0.05;

      renderer.render(scene, camera);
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
  }, [waveRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
}

// ============================================================================
// 1.5 ГЛАВНЫЙ ЗАГОЛОВОК, СИНХРОНИЗИРОВАННЫЙ С ВОЛНОЙ ФОНА
// ============================================================================
function HeroWaveTitle({ line1, line2, waveRef }) {
  const wordRefs = useRef([]);
  const words1 = line1.split(' ');
  const words2 = line2.split(' ');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId;
    const animateWords = () => {
      frameId = requestAnimationFrame(animateWords);
      const { x, y, t } = waveRef.current;

      for (let i = 0; i < wordRefs.current.length; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;

        const phase = i * 0.65;
        const waveY = Math.sin(t * 1.1 - phase) * 3.0 + y * (5.0 + (i % 3) * 1.4);
        const waveX = Math.cos(t * 0.7 - phase) * 1.5 + x * (6.5 + (i % 3) * 1.8);
        const tilt = Math.sin(t * 0.85 - phase) * 0.4 + x * 0.65;

        el.style.transform = `translate3d(${waveX.toFixed(2)}px, ${waveY.toFixed(
          2
        )}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
    };

    animateWords();
    return () => cancelAnimationFrame(frameId);
  }, [line1, line2, waveRef]);

  wordRefs.current = [];
  let runningIdx = 0;

  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.08 }}
      className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
    >
      <span className="block">
        {words1.map((word, idx) => {
          const refIdx = runningIdx++;
          return (
            <span
              key={`l1-${idx}-${word}`}
              ref={(el) => {
                wordRefs.current[refIdx] = el;
              }}
              className="inline-block will-change-transform mr-[0.26em] last:mr-0"
            >
              {word}
            </span>
          );
        })}
      </span>
      <span className="block text-stone-400 pb-1">
        {words2.map((word, idx) => {
          const refIdx = runningIdx++;
          return (
            <span
              key={`l2-${idx}-${word}`}
              ref={(el) => {
                wordRefs.current[refIdx] = el;
              }}
              className="inline-block will-change-transform mr-[0.26em] last:mr-0"
            >
              {word}
            </span>
          );
        })}
      </span>
    </motion.h1>
  );
}

// ============================================================================
// 2. БЕСШОВНЫЙ ПОРТРЕТ (МЯГКОЕ РАСТВОРЕНИЕ БЕЗ КВАДРАТНОГО КОНТУРА)
// ============================================================================
function SeamlessPortrait({ avatarUrl }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[420px] select-none"
    >
      <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-r from-amber-500/12 via-transparent to-stone-300/10 blur-3xl" />

      <div
        className="relative aspect-square w-full overflow-hidden rounded-full"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 47% 47% at 50% 50%, #000 52%, rgba(0,0,0,0.65) 70%, rgba(0,0,0,0.16) 86%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 47% 47% at 50% 50%, #000 52%, rgba(0,0,0,0.65) 70%, rgba(0,0,0,0.16) 86%, transparent 100%)'
        }}
      >
        {!imgError ? (
          <img
            src={avatarUrl}
            alt="Andrey"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center contrast-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] text-xs font-mono text-stone-400">
            public/avatar.jpg
          </div>
        )}

        <motion.div
          animate={{ x: ['-100%', '240%'] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 6,
            ease: 'easeInOut'
          }}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-12"
        />
      </div>
    </motion.div>
  );
}

// ============================================================================
// 3. СТУДИЙНЫЕ ОБЛОЖКИ ДЛЯ КАРТОЧЕК (КОНТРАСТНЫЙ СВЕТ + АВТО-ВИДЕО MP4)
// ============================================================================
function StudioCardVisual({ art, videoSrc, label, isSelected }) {
  if (videoSrc) {
    return (
      <div className="relative w-full h-full bg-black overflow-hidden">
        <PreviewVideo src={videoSrc} />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3">
          <span className="font-mono text-[10px] tracking-wider text-stone-200 uppercase">
            {label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#050608] overflow-hidden">
      {art === 'ring' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#06090c] via-[#1a0f07] to-[#b85a1c]" />
          <div className="absolute bottom-0 inset-x-0 h-[44%] bg-gradient-to-t from-[#d9742b]/85 via-[#8c3d12]/40 to-transparent" />
          <svg viewBox="0 0 180 240" className="absolute inset-0 w-full h-full">
            <ellipse
              cx="90"
              cy="128"
              rx="48"
              ry="24"
              fill="none"
              stroke="#fff4e0"
              strokeWidth="4.5"
              opacity="0.92"
            />
            <ellipse
              cx="90"
              cy="128"
              rx="48"
              ry="24"
              fill="none"
              stroke="#ffaa55"
              strokeWidth="12"
              opacity="0.22"
            />
            <circle cx="54" cy="113" r="4" fill="#ffffff" />
            <line x1="36" y1="113" x2="72" y2="113" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" />
            <line x1="54" y1="95" x2="54" y2="131" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" />
          </svg>
        </>
      )}

      {art === 'flare' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e191e] via-[#070a0d] to-[#17110d]" />
          <div className="absolute top-[36%] left-[20%] w-32 h-24 rounded-full bg-white/80 blur-2xl" />
          <div className="absolute top-[42%] left-[10%] w-40 h-10 bg-gradient-to-r from-transparent via-amber-100/90 to-transparent -rotate-12 blur-md" />
          <div className="absolute inset-x-4 bottom-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
        </>
      )}

      {art === 'amberMonolith' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#07151b] via-[#0e1418] to-[#040608]" />
          <div className="absolute top-[22%] right-[12%] w-28 h-40 rounded-lg bg-gradient-to-tr from-[#c94a12] via-[#ff8833] to-[#ffe6ba] opacity-90 blur-[2px]" />
          <div className="absolute top-[22%] left-[18%] w-20 h-40 rounded-lg bg-gradient-to-b from-[#16272e] to-[#06090c] border-r border-amber-300/40" />
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-black via-black/90 to-transparent" />
        </>
      )}

      {art === 'orb' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#08131a] via-[#0a0c10] to-[#1f1308]" />
          <div className="absolute top-[34%] left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-tr from-[#090c10] via-[#38bdf8]/40 to-[#fff6e5] shadow-[0_0_45px_rgba(56,189,248,0.45)]" />
          <div className="absolute top-[39%] left-[56%] w-6 h-6 rounded-full bg-white blur-[4px]" />
        </>
      )}

      {art === 'prismGlass' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e1418] via-[#090a0d] to-[#1d140e]" />
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-24 h-36 rounded-2xl border border-white/25 bg-gradient-to-br from-white/25 via-white/5 to-transparent backdrop-blur-md rotate-6 shadow-[0_0_40px_rgba(255,255,255,0.12)]" />
          <div className="absolute bottom-[24%] left-[25%] w-16 h-16 rounded-full bg-teal-300/35 blur-xl" />
        </>
      )}

      {art === 'waveGrid' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#061210] via-[#070a0b] to-[#050608]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-5 gap-2.5 p-5">
              {Array.from({ length: 25 }).map((_, i) => {
                const bright = i === 12 || i === 7 || i === 17 || i === 11 || i === 13;
                return (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-sm ${
                      bright
                        ? 'bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]'
                        : 'bg-white/12'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}

      {art === 'crimsonGlow' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#080608] via-[#1c0805] to-[#050507]" />
          <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-20 h-36 rounded-full bg-gradient-to-t from-[#ff3d00] via-[#ff7b29] to-[#fff0c2] blur-xl opacity-90" />
          <div className="absolute top-[24%] left-1/2 -translate-x-1/2 w-8 h-28 rounded-full bg-gradient-to-t from-[#ff571a] to-white opacity-85 blur-[2px]" />
        </>
      )}

      {art === 'blueprint' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#120e09] via-[#090807] to-[#050507]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(251,191,36,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,0.22) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-28 border border-amber-300/70 rotate-12 shadow-[0_0_30px_rgba(251,191,36,0.3)]" />
          <div className="absolute top-[36%] left-[38%] w-3 h-3 rounded-full bg-white shadow-[0_0_16px_#ffffff]" />
        </>
      )}

      {art === 'horizon' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b12] via-[#0c1320] to-[#05070a]" />
          <svg viewBox="0 0 180 240" className="absolute inset-0 w-full h-full">
            <path
              d="M 10 175 C 50 165, 65 100, 100 112 C 130 122, 145 72, 175 58"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="3"
            />
            <path
              d="M 10 175 C 50 165, 65 100, 100 112 C 130 122, 145 72, 175 58"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="12"
              opacity="0.24"
            />
            <circle cx="145" cy="76" r="5" fill="#ffffff" />
          </svg>
        </>
      )}

      {art === 'chromeArc' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#060708] via-[#13171b] to-[#2c3138]" />
          <div className="absolute top-[28%] left-[18%] w-28 h-28 rounded-full border-[10px] border-stone-200/80 border-b-transparent border-l-transparent rotate-45 shadow-[0_0_25px_rgba(255,255,255,0.28)]" />
          <div className="absolute bottom-[28%] right-[22%] w-16 h-16 rounded-full bg-amber-300/45 blur-xl" />
        </>
      )}

      {art === 'nebula' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0e0a1a] via-[#07070c] to-[#1a0d08]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-gradient-to-tr from-violet-500/60 via-amber-300/50 to-white/80 blur-xl" />
          <div className="absolute top-[46%] left-[48%] w-3 h-3 rounded-full bg-white shadow-[0_0_20px_#fff]" />
        </>
      )}

      {art === 'circuit' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#071112] via-[#06080a] to-[#0c0a09]" />
          <svg viewBox="0 0 180 240" className="absolute inset-0 w-full h-full">
            <polyline
              points="30,190 65,145 115,145 145,95 145,45"
              fill="none"
              stroke="#e5e5e0"
              strokeWidth="2"
              opacity="0.85"
            />
            <circle cx="65" cy="145" r="4" fill="#34d399" />
            <circle cx="115" cy="145" r="4" fill="#ffffff" />
            <circle cx="145" cy="95" r="5" fill="#fbbf24" />
          </svg>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-3 py-2.5 flex items-center justify-between">
        <span className="font-mono text-[9px] sm:text-[10px] tracking-widest uppercase text-stone-200/90">
          {label}
        </span>
        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />}
      </div>
    </div>
  );
}

// ============================================================================
// 4. 3D-ГАЛЕРЕЯ С ГЛУБИНОЙ РЕЗКОСТИ (SPHERE / BARREL / HELIX)
// ============================================================================
function getModePosition(index, total, mode, radius) {
  if (mode === 'barrel') {
    const ring = index < total / 2 ? -1 : 1;
    const half = total / 2;
    const idxInRing = index % half;
    const angle = (idxInRing / half) * Math.PI * 2 + (ring === 1 ? Math.PI / half : 0);
    return {
      x: Math.sin(angle) * (radius * 1.18),
      y: ring * (radius * 0.56),
      z: Math.cos(angle) * (radius * 1.18)
    };
  }

  if (mode === 'helix') {
    const norm = index / (total - 1) - 0.5;
    const angle = index * 0.88;
    return {
      x: Math.sin(angle) * (radius * 1.05),
      y: norm * (radius * 1.95),
      z: Math.cos(angle) * (radius * 1.05)
    };
  }

  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi) * 0.92,
    z: radius * Math.sin(phi) * Math.sin(theta)
  };
}

function DepthOfFieldGallery({ lang, t }) {
  const [mode, setMode] = useState('sphere');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);

  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const modeRef = useRef('sphere');

  const stateRef = useRef({
    rotY: 0,
    rotX: 0.08,
    pointerX: 0,
    pointerY: 0,
    pointerInside: false,
    hoveredCard: -1,
    focusTargetRotY: null,
    touchStartX: null,
    touchStartY: null,
    isHorizontalDrag: false,
    dragDist: 0,
    touchVelY: 0,
    currentCoords: GALLERY_CARDS.map((_, i) =>
      getModePosition(i, GALLERY_CARDS.length, 'sphere', 180)
    )
  });

  useEffect(() => {
    modeRef.current = mode;
    stateRef.current.focusTargetRotY = null;
  }, [mode]);

  const focusCard = (cardIdx) => {
    const isMobile = window.innerWidth < 640;
    const radius = isMobile ? 116 : 205;
    const targetPos = getModePosition(
      cardIdx,
      GALLERY_CARDS.length,
      modeRef.current,
      radius
    );
    stateRef.current.focusTargetRotY = -Math.atan2(targetPos.x, targetPos.z);
  };

  useEffect(() => {
    let frameId;

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const s = stateRef.current;
      const isMobile = window.innerWidth < 640;
      const radius = isMobile ? 116 : 205;
      const focal = isMobile ? 520 : 760;

      if (s.focusTargetRotY !== null) {
        let diff = (s.focusTargetRotY - s.rotY) % (Math.PI * 2);
        if (diff > Math.PI) diff -= Math.PI * 2;
        if (diff < -Math.PI) diff += Math.PI * 2;
        s.rotY += diff * 0.085;
        if (Math.abs(diff) < 0.015) {
          s.focusTargetRotY = null;
        }
      } else {
        const hoverBrake = s.hoveredCard !== -1 ? 0.14 : 1;
        const baseSpin = 0.0042;
        const cursorSteer = s.pointerInside ? s.pointerX * 0.018 : 0;
        const dragPause = s.isHorizontalDrag ? 0 : 1;
        s.rotY += (baseSpin + cursorSteer) * hoverBrake * dragPause + s.touchVelY;
        s.touchVelY *= s.isHorizontalDrag ? 0.72 : 0.95;
        if (Math.abs(s.touchVelY) < 0.0002) s.touchVelY = 0;
      }

      const targetRotX = s.pointerInside ? -s.pointerY * 0.36 : 0.08;
      s.rotX += (targetRotX - s.rotX) * 0.06;

      const cosY = Math.cos(s.rotY);
      const sinY = Math.sin(s.rotY);
      const cosX = Math.cos(s.rotX);
      const sinX = Math.sin(s.rotX);

      for (let i = 0; i < GALLERY_CARDS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const target = getModePosition(i, GALLERY_CARDS.length, modeRef.current, radius);
        const cur = s.currentCoords[i];
        cur.x += (target.x - cur.x) * 0.085;
        cur.y += (target.y - cur.y) * 0.085;
        cur.z += (target.z - cur.z) * 0.085;

        const x1 = cur.x * cosY + cur.z * sinY;
        const z1 = -cur.x * sinY + cur.z * cosY;
        const y2 = cur.y * cosX - z1 * sinX;
        const z2 = cur.y * sinX + z1 * cosX;

        const pScale = focal / (focal - z2);
        const screenX = x1 * pScale;
        const screenY = y2 * pScale;

        const depthNorm = Math.max(0, Math.min(1, (radius - z2) / (radius * 2)));
        const isHovered = s.hoveredCard === i;
        const blurPx = isHovered ? 0 : Math.pow(depthNorm, 1.35) * 7.5;
        const opacity = isHovered ? 1 : Math.max(0.16, 1 - Math.pow(depthNorm, 1.15) * 0.84);
        const brightness = isHovered ? 1.12 : Math.max(0.32, 1.06 - depthNorm * 0.72);
        const hoverScale = isHovered ? 1.07 : 1;

        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(
          1
        )}px, 0) scale(${(pScale * hoverScale).toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = `blur(${blurPx.toFixed(1)}px) brightness(${brightness.toFixed(2)})`;
        el.style.zIndex = String(Math.round(z2 + 500));
      }
    };

    tick();
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleMouseMove = (e) => {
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
  const activeProject = PROJECTS[activeProjectIndex] || PROJECTS[0];
  const activeInfo = activeProject[lang];
  const activeDemoUrl = activeInfo.demoUrl || activeProject.demoUrl;

  const selectProjectByIndex = (idx) => {
    const wrapped = (idx + PROJECTS.length) % PROJECTS.length;
    const proj = PROJECTS[wrapped];
    setSelectedProjectId(proj.id);
    const matchingCardIdx = GALLERY_CARDS.findIndex((c) => c.projectId === proj.id);
    if (matchingCardIdx !== -1) focusCard(matchingCardIdx);
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-7 overflow-x-clip"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          {t.workTitle}
        </h2>
        <p className="text-xs text-stone-400">{t.workHint}</p>
      </div>

      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative h-[430px] sm:h-[560px] w-full flex items-center justify-center select-none overflow-x-clip touch-pan-y"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(224,166,108,0.11) 0%, transparent 65%)'
          }}
        />

        <div className="relative w-full h-full flex items-center justify-center">
          {GALLERY_CARDS.map((card, idx) => {
            const isSelected = card.projectId === selectedProjectId;

            return (
              <button
                key={card.id}
                type="button"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  stateRef.current.hoveredCard = idx;
                }}
                onMouseLeave={() => {
                  if (stateRef.current.hoveredCard === idx) {
                    stateRef.current.hoveredCard = -1;
                  }
                }}
                onClick={() => {
                  if (stateRef.current.dragDist > 10) {
                    stateRef.current.dragDist = 0;
                    return;
                  }
                  setSelectedProjectId(card.projectId);
                  focusCard(idx);
                }}
                className={`absolute w-[104px] h-[140px] sm:w-[152px] sm:h-[206px] rounded-xl overflow-hidden text-left shadow-[0_24px_50px_rgba(0,0,0,0.85)] will-change-transform cursor-pointer border transition-colors ${
                  isSelected
                    ? 'border-amber-300/65'
                    : 'border-white/[0.08] hover:border-white/40'
                }`}
              >
                <StudioCardVisual
                  art={card.art}
                  videoSrc={card.videoSrc || null}
                  label={card.label}
                  isSelected={isSelected}
                />
              </button>
            );
          })}
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-1 rounded-md border border-white/15 bg-black/85 backdrop-blur-xl p-1">
          {[
            { id: 'sphere', label: 'SPHERE' },
            { id: 'barrel', label: 'BARREL' },
            { id: 'helix', label: 'HELIX' }
          ].map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`relative rounded px-3 py-1 text-[10px] font-mono font-semibold tracking-wider transition-colors cursor-pointer ${
                  active ? 'text-stone-950' : 'text-stone-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dof-mode-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded bg-stone-100"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d0e12]/85 backdrop-blur-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-amber-300 font-semibold">
              {activeProject.index} / 0{PROJECTS.length}
            </span>
            <span className="font-mono text-xs text-stone-400">
              {activeInfo.category}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeProject.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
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
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectProjectByIndex(activeProjectIndex - 1)}
              aria-label="Previous project"
              className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectProjectByIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    p.id === selectedProjectId
                      ? 'w-6 bg-amber-300'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={p[lang].title}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => selectProjectByIndex(activeProjectIndex + 1)}
              aria-label="Next project"
              className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={activeDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 hover:bg-amber-200 text-stone-950 px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{t.openSite}</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-white/40 text-stone-200 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Code2 size={15} />
              <span>{t.openCode}</span>
            </a>
          </div>
        </div>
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
  const waveRef = useRef({ x: 0, y: 0, t: 0 });

  const t = COPY[lang];

  return (
    <div className="min-h-screen bg-[#070709] text-stone-100 relative overflow-x-clip selection:bg-amber-300 selection:text-stone-950">
      {/* Reactive Three.js Wave Field */}
      <DynamicWaveCanvas waveRef={waveRef} />

      {/* Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#070709]/75 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-stone-100"
          >
            {PROFILE.brand}
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-stone-400">
            <a href="#work" className="hover:text-white transition-colors">
              {t.navWork}
            </a>
            <a href="#scope" className="hover:text-white transition-colors">
              {t.navScope}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-[11px] font-mono">
              {['ru', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition-colors cursor-pointer ${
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
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-stone-100 hover:bg-amber-200 text-stone-950 px-4 py-1.5 text-xs font-bold transition-colors"
            >
              <span>{t.navContact}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 overflow-x-clip">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-20 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center overflow-x-clip">
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-widest text-amber-300/90"
            >
              {t.eyebrow}
            </motion.p>

            <HeroWaveTitle
              line1={t.heroTitle1}
              line2={t.heroTitle2}
              waveRef={waveRef}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              {t.heroSub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-stone-100 hover:bg-amber-200 text-stone-950 px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{t.ctaWork}</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-stone-200 px-6 py-3.5 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Send size={15} />
                <span>{t.ctaTg}</span>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <SeamlessPortrait avatarUrl={PROFILE.avatarUrl} />
          </div>
        </section>

        {/* TRUE 3D DEPTH-OF-FIELD GALLERY */}
        <DepthOfFieldGallery lang={lang} t={t} />

        {/* CAPABILITIES */}
        <section id="scope" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber-300/90">
              {t.scopeEyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t.scopeTitle}
            </h2>
          </div>

          <div className="border-t border-white/10 divide-y divide-white/10">
            {t.capabilities.map((item, idx) => {
              const isOpen = openCap === idx;
              return (
                <div key={item.num} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenCap(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs text-amber-300/90">
                        {item.num}
                      </span>
                      <span className="text-lg sm:text-2xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden md:inline-block font-mono text-xs text-stone-500">
                        {item.stack}
                      </span>
                      <span className="h-8 w-8 rounded-full border border-white/15 flex items-center justify-center text-stone-300 group-hover:border-white/40 transition-colors">
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pl-8 sm:pl-14 pr-4 max-w-2xl space-y-2">
                          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
                            {item.detail}
                          </p>
                          <p className="md:hidden font-mono text-xs text-stone-500">
                            {item.stack}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-20">
          <div className="rounded-3xl border border-white/10 bg-[#0d0e12]/85 backdrop-blur-xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-xs text-amber-300/90">{PROFILE.brand}</p>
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
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-stone-100 hover:bg-amber-200 text-stone-950 px-6 py-3.5 text-sm font-bold transition-colors"
              >
                <Send size={15} />
                <span>{t.footerBtn}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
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