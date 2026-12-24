import { useEffect, useRef } from 'react';

// Единая тёплая палитра amber (#e0a66c / #f0c896)
const AMBER = '224, 166, 108';
const AMBER_SOFT = '240, 200, 150';
const AMBER_LIGHT = '248, 222, 192';

// Генератор 6 граней для 3D-блока (мебель, остров, шкаф)
function createBox(x0, y0, z0, x1, y1, z1, fill, stroke) {
  const v = [
    [x0, y0, z0], // 0
    [x1, y0, z0], // 1
    [x1, y1, z0], // 2
    [x0, y1, z0], // 3
    [x0, y0, z1], // 4
    [x1, y0, z1], // 5
    [x1, y1, z1], // 6
    [x0, y1, z1], // 7
  ];
  const faces = [
    [0, 1, 2, 3], // задняя
    [4, 5, 6, 7], // передняя
    [0, 4, 7, 3], // левая
    [1, 5, 6, 2], // правая
    [3, 2, 6, 7], // верхняя
    [0, 1, 5, 4], // нижняя
  ];
  return faces.map((idxs) => ({
    points: idxs.map((i) => v[i]),
    fill,
    stroke,
    lineWidth: 1,
  }));
}

// Статичная геометрия комнаты в 3D-координатах
const FLOOR_Y = -1.0;
const WALL_H = 1.35;
const HALF = 2.0;

const FLOOR_POLY = {
  points: [
    [-HALF, FLOOR_Y, -HALF],
    [HALF, FLOOR_Y, -HALF],
    [HALF, FLOOR_Y, HALF],
    [-HALF, FLOOR_Y, HALF],
  ],
  fill: `rgba(${AMBER}, 0.06)`,
  stroke: `rgba(${AMBER}, 0.48)`,
  lineWidth: 1.3,
};

const WALL_POLYS = [
  // Задняя стена
  {
    points: [
      [-HALF, FLOOR_Y, -HALF],
      [HALF, FLOOR_Y, -HALF],
      [HALF, WALL_H, -HALF],
      [-HALF, WALL_H, -HALF],
    ],
    fill: `rgba(${AMBER}, 0.048)`,
    stroke: `rgba(${AMBER}, 0.44)`,
    lineWidth: 1.25,
  },
  // Левая стена
  {
    points: [
      [-HALF, FLOOR_Y, -HALF],
      [-HALF, FLOOR_Y, HALF],
      [-HALF, WALL_H, HALF],
      [-HALF, WALL_H, -HALF],
    ],
    fill: `rgba(${AMBER}, 0.035)`,
    stroke: `rgba(${AMBER}, 0.38)`,
    lineWidth: 1.25,
  },
];

const FURNITURE_POLYS = [
  // Угловой диван (основная часть)
  ...createBox(-1.72, FLOOR_Y, -0.75, -0.92, -0.58, 0.85, `rgba(${AMBER}, 0.075)`, `rgba(${AMBER}, 0.68)`),
  // Спинка дивана
  ...createBox(-1.72, -0.58, -0.75, -1.48, -0.2, 0.85, `rgba(${AMBER}, 0.095)`, `rgba(${AMBER}, 0.75)`),
  // Угловая секция дивана
  ...createBox(-1.72, FLOOR_Y, -1.52, -0.45, -0.58, -0.75, `rgba(${AMBER}, 0.075)`, `rgba(${AMBER}, 0.68)`),
  // Журнальный столик
  ...createBox(-0.42, FLOOR_Y, -0.22, 0.45, -0.7, 0.55, 'rgba(255, 255, 255, 0.05)', `rgba(${AMBER_SOFT}, 0.82)`),
  // Кухонный остров / консоль
  ...createBox(0.58, FLOOR_Y, -1.72, 1.72, -0.32, -1.12, `rgba(${AMBER}, 0.08)`, `rgba(${AMBER}, 0.72)`),
  // Верхний модуль на стене
  ...createBox(0.58, 0.32, -1.96, 1.72, 0.78, -1.6, `rgba(${AMBER}, 0.06)`, `rgba(${AMBER}, 0.56)`),
];

// Детали стен: панорамное окно + дверной проём
const ARCHITECTURAL_LINES = [
  [[-1.45, -0.15, -1.98], [0.22, -0.15, -1.98]],
  [[0.22, -0.15, -1.98], [0.22, 0.98, -1.98]],
  [[0.22, 0.98, -1.98], [-1.45, 0.98, -1.98]],
  [[-1.45, 0.98, -1.98], [-1.45, -0.15, -1.98]],
  [[-0.62, -0.15, -1.98], [-0.62, 0.98, -1.98]],
  [[-1.98, FLOOR_Y, 1.08], [-1.98, 0.78, 1.08]],
  [[-1.98, 0.78, 1.08], [-1.98, 0.78, 1.76]],
  [[-1.98, 0.78, 1.76], [-1.98, FLOOR_Y, 1.76]],
];

const CORNER_NODES = [
  [-HALF, FLOOR_Y, -HALF],
  [HALF, FLOOR_Y, -HALF],
  [HALF, FLOOR_Y, HALF],
  [-HALF, FLOOR_Y, HALF],
  [-HALF, WALL_H, -HALF],
  [HALF, WALL_H, -HALF],
  [-HALF, WALL_H, HALF],
];

const PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const angle = (i / 34) * Math.PI * 2;
  const radius = 2.4 + (i % 5) * 0.36;
  return {
    x: Math.cos(angle) * radius,
    y: -1.1 + ((i * 7) % 13) * 0.22,
    z: Math.sin(angle) * radius,
    size: 1.1 + (i % 3) * 0.55,
    speed: 0.3 + (i % 4) * 0.15,
    phase: i * 0.9,
  };
});

export default function Room3DPreview({ lang = 'ru', className = '', reducedMotion }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const drawStaticRef = useRef(null);

  const interactionRef = useRef({
    dragging: false,
    hasDragged: false,
    lastX: 0,
    lastY: 0,
    userRotY: 0,
    userRotX: 0,
    hoverNormX: 0,
    hoverNormY: 0,
    pointerX: 0,
    pointerY: 0,
    isHovered: false,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReduced = reducedMotion ?? mq.matches;
    let isVisible = true;
    let width = 300;
    let height = 240;
    let rafId = 0;

    let currentRotY = 0.68;
    let currentRotX = 0.46;

    const project = (pt, rotX, rotY, fov, camDist, cx, cy) => {
      const [x, y, z] = pt;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const depth = camDist - z2;
      const scale = fov / Math.max(depth, 1.2);

      return {
        x: cx + x1 * scale,
        y: cy - y2 * scale,
        z: z2,
        scale,
      };
    };

    const drawPoly = (poly, rotX, rotY, fov, camDist, cx, cy) => {
      const pts = poly.points.map((p) => project(p, rotX, rotY, fov, camDist, cx, cy));
      const avgZ = pts.reduce((sum, p) => sum + p.z, 0) / pts.length;
      return { ...poly, pts, avgZ };
    };

    const drawFrame = (t, snapCamera = false) => {
      const st = interactionRef.current;

      const swayY = isReduced
        ? 0
        : st.hasDragged
          ? Math.sin(t * 0.45) * 0.05
          : Math.sin(t * 0.65) * 0.24;
      const hoverY = isReduced || st.dragging ? 0 : st.hoverNormX * 0.28;
      const hoverX = isReduced || st.dragging ? 0 : st.hoverNormY * 0.14;

      const targetRotY = 0.68 + st.userRotY + swayY + hoverY;
      const targetRotX = Math.max(0.16, Math.min(1.08, 0.46 + st.userRotX + hoverX));

      if (snapCamera) {
        currentRotY = targetRotY;
        currentRotX = targetRotX;
      } else {
        currentRotY += (targetRotY - currentRotY) * 0.09;
        currentRotX += (targetRotX - currentRotX) * 0.09;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.53;
      const fov = Math.min(width, height) * 1.48;
      const camDist = 8.4;

      // 1. Мягкое фоновое свечение
      const glowX = !isReduced && st.isHovered ? st.pointerX : cx;
      const glowY = !isReduced && st.isHovered ? st.pointerY : cy;
      const glow = ctx.createRadialGradient(
        glowX,
        glowY,
        8,
        glowX,
        glowY,
        Math.max(width, height) * 0.58
      );
      glow.addColorStop(0, `rgba(${AMBER}, 0.2)`);
      glow.addColorStop(0.55, `rgba(${AMBER}, 0.05)`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Парящие 3D-частицы
      PARTICLES.forEach((p) => {
        const yFloat = isReduced ? p.y : p.y + Math.sin(t * p.speed + p.phase) * 0.14;
        const proj = project([p.x, yFloat, p.z], currentRotX, currentRotY, fov, camDist, cx, cy);
        const alpha = Math.max(0.12, Math.min(0.62, (proj.z + 3.5) / 6.5));
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, p.size * (proj.scale / 45), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${AMBER_SOFT}, ${alpha.toFixed(2)})`;
        ctx.fill();
      });

      // 3. Пол + сетка пола
      const floorProjected = drawPoly(FLOOR_POLY, currentRotX, currentRotY, fov, camDist, cx, cy);
      ctx.beginPath();
      floorProjected.pts.forEach((p, idx) =>
        idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
      );
      ctx.closePath();
      ctx.fillStyle = floorProjected.fill;
      ctx.fill();

      ctx.strokeStyle = `rgba(${AMBER}, 0.16)`;
      ctx.lineWidth = 0.85;
      const steps = 6;
      for (let i = 1; i < steps; i++) {
        const offset = -HALF + (i / steps) * (HALF * 2);
        const a1 = project([offset, FLOOR_Y, -HALF], currentRotX, currentRotY, fov, camDist, cx, cy);
        const a2 = project([offset, FLOOR_Y, HALF], currentRotX, currentRotY, fov, camDist, cx, cy);
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();

        const b1 = project([-HALF, FLOOR_Y, offset], currentRotX, currentRotY, fov, camDist, cx, cy);
        const b2 = project([HALF, FLOOR_Y, offset], currentRotX, currentRotY, fov, camDist, cx, cy);
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }

      // 4. Стены и мебель (сортировка по глубине Z)
      const allPolys = [...WALL_POLYS, ...FURNITURE_POLYS]
        .map((poly) => drawPoly(poly, currentRotX, currentRotY, fov, camDist, cx, cy))
        .sort((a, b) => a.avgZ - b.avgZ);

      allPolys.forEach((poly) => {
        ctx.beginPath();
        poly.pts.forEach((p, idx) =>
          idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
        );
        ctx.closePath();
        if (poly.fill) {
          ctx.fillStyle = poly.fill;
          ctx.fill();
        }
        if (poly.stroke) {
          ctx.strokeStyle = poly.stroke;
          ctx.lineWidth = poly.lineWidth;
          ctx.stroke();
        }
      });

      // Контур пола
      ctx.beginPath();
      floorProjected.pts.forEach((p, idx) =>
        idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
      );
      ctx.closePath();
      ctx.strokeStyle = floorProjected.stroke;
      ctx.lineWidth = floorProjected.lineWidth;
      ctx.stroke();

      // 5. Окно и дверной проём
      ctx.strokeStyle = `rgba(${AMBER_LIGHT}, 0.72)`;
      ctx.lineWidth = 1.25;
      ARCHITECTURAL_LINES.forEach(([pA, pB]) => {
        const a = project(pA, currentRotX, currentRotY, fov, camDist, cx, cy);
        const b = project(pB, currentRotX, currentRotY, fov, camDist, cx, cy);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      // 6. Узловые точки углов
      CORNER_NODES.forEach((node) => {
        const p = project(node, currentRotX, currentRotY, fov, camDist, cx, cy);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#f0c896';
        ctx.fill();
      });

      // 7. Чертёжные размерные выноски
      const unit = lang === 'en' ? 'm' : 'м';
      const dimSpecs = [
        { a: [-HALF, FLOOR_Y, HALF + 0.32], b: [HALF, FLOOR_Y, HALF + 0.32], label: `6.4 ${unit}` },
        { a: [HALF + 0.32, FLOOR_Y, -HALF], b: [HALF + 0.32, FLOOR_Y, HALF], label: `4.2 ${unit}` },
        { a: [HALF + 0.28, FLOOR_Y, -HALF], b: [HALF + 0.28, WALL_H, -HALF], label: `H 2.9 ${unit}` },
      ];

      ctx.font = '600 10px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      dimSpecs.forEach(({ a, b, label }) => {
        const pa = project(a, currentRotX, currentRotY, fov, camDist, cx, cy);
        const pb = project(b, currentRotX, currentRotY, fov, camDist, cx, cy);

        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = `rgba(${AMBER}, 0.38)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
        ctx.restore();

        const mx = (pa.x + pb.x) / 2;
        const my = (pa.y + pb.y) / 2;

        const tw = ctx.measureText(label).width + 10;
        ctx.fillStyle = 'rgba(10, 10, 14, 0.84)';
        ctx.beginPath();
        ctx.roundRect(mx - tw / 2, my - 8, tw, 16, 4);
        ctx.fill();

        ctx.fillStyle = `rgba(${AMBER_SOFT}, 0.95)`;
        ctx.fillText(label, mx, my + 0.5);
      });
    };

    drawStaticRef.current = () => drawFrame(0, true);

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (isReduced || !isVisible || document.hidden || rafId) return;
      const tick = (now) => {
        if (!isVisible || document.hidden || isReduced) {
          rafId = 0;
          return;
        }
        drawFrame(now * 0.001, false);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(200, rect.width);
      height = Math.max(180, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (isReduced || !isVisible) drawFrame(0, true);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (isReduced) drawFrame(0, true);
          else startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '80px 0px' }
    );
    io.observe(wrap);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (e) => {
      if (reducedMotion !== undefined) return;
      isReduced = e.matches;
      if (isReduced) {
        stopLoop();
        drawFrame(0, true);
      } else {
        startLoop();
      }
    };
    mq.addEventListener('change', onMotionChange);

    if (isReduced) drawFrame(0, true);
    else startLoop();

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mq.removeEventListener('change', onMotionChange);
      drawStaticRef.current = null;
    };
  }, [lang, reducedMotion]);

  const endDrag = (e) => {
    interactionRef.current.dragging = false;
    if (e?.currentTarget && e.pointerId !== undefined && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerDown = (e) => {
    const st = interactionRef.current;
    st.dragging = true;
    st.hasDragged = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const st = interactionRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    st.isHovered = true;
    st.pointerX = e.clientX - rect.left;
    st.pointerY = e.clientY - rect.top;
    st.hoverNormX = (st.pointerX / rect.width - 0.5) * 2;
    st.hoverNormY = (st.pointerY / rect.height - 0.5) * 2;

    if (st.dragging) {
      const dx = e.clientX - st.lastX;
      const dy = e.clientY - st.lastY;
      st.userRotY += dx * 0.01;
      st.userRotX = Math.max(-0.3, Math.min(0.62, st.userRotX + dy * 0.008));
      st.lastX = e.clientX;
      st.lastY = e.clientY;
      if (reducedMotion) drawStaticRef.current?.();
    }
  };

  const handlePointerLeave = () => {
    const st = interactionRef.current;
    st.dragging = false;
    st.isHovered = false;
    st.hoverNormX = 0;
    st.hoverNormY = 0;
  };

  const handleKeyDown = (e) => {
    const st = interactionRef.current;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      st.hasDragged = true;
      st.userRotY -= 0.16;
      drawStaticRef.current?.();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      st.hasDragged = true;
      st.userRotY += 0.16;
      drawStaticRef.current?.();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      st.hasDragged = true;
      st.userRotX = Math.max(-0.3, st.userRotX - 0.1);
      drawStaticRef.current?.();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      st.hasDragged = true;
      st.userRotX = Math.min(0.62, st.userRotX + 0.1);
      drawStaticRef.current?.();
    }
  };

  return (
    <div
      ref={wrapRef}
      role="img"
      tabIndex={0}
      aria-label={
        lang === 'en'
          ? 'Interactive 3D apartment wireframe. Drag or use arrow keys to rotate.'
          : 'Интерактивный 3D-макет комнаты. Перетащите или используйте стрелки для вращения.'
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={() => {
        interactionRef.current.dragging = false;
      }}
      onPointerLeave={handlePointerLeave}
      onBlur={handlePointerLeave}
      onKeyDown={handleKeyDown}
      className={`relative select-none touch-none rounded-2xl cursor-grab active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />

      <div className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center rounded-full border border-[#e0a66c]/35 bg-[#070709]/80 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#f0c896] backdrop-blur-sm">
        {lang === 'en' ? '3D · Drag to rotate' : '3D · Покрутите макет'}
      </div>
    </div>
  );
}