import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
}

/** Light celebration particles — cheap 2D canvas, disabled for reduced motion. */
export default function Sparks({ active = true }: { active?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles: Particle[] = [];
    const colors = ['#F0C978', '#FFE3A8', '#40D9D0', '#8067E8', '#FFFFFF'];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (burst = false) => {
      const cx = width * (0.2 + Math.random() * 0.6);
      const cy = height * (burst ? 0.32 + Math.random() * 0.2 : 0.85);
      const angle = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 0.7;
      const speed = burst ? 0.9 + Math.random() * 2.4 : 0.22 + Math.random() * 0.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: burst ? 90 + Math.random() * 60 : 220 + Math.random() * 160,
        size: burst ? 1 + Math.random() * 1.6 : 0.7 + Math.random() * 1.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    resize();
    for (let i = 0; i < 40; i++) spawn();
    for (let i = 0; i < 3; i++) spawn(true);

    let lastBurst = 0;
    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      if (now - lastBurst > 5200) {
        lastBurst = now;
        for (let i = 0; i < 26; i++) spawn(true);
      }
      if (particles.length < 120) spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.0035;
        p.vx *= 0.998;
        const alpha = Math.max(0, 1 - p.life / p.max);
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        if (p.life >= p.max || p.y > height + 20) particles.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return <canvas ref={ref} className="sparks" aria-hidden="true" />;
}
