import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';

const COUNT = 26;

/** Gold dust drifting through the page below the first screen. It floats above backgrounds and below text. */
export function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null);
  // Phones already get the dust inside the silk film; a second animated layer only slows them down.
  const [touch] = useState(() => window.matchMedia('(pointer: coarse)').matches);
  const enabled = !useReducedMotion() && !touch && eventConfig.goldDust;

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!enabled || !canvas || !context) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const dust = Array.from({ length: COUNT }, () => ({
      // Gathers at the sides: a speck beside a letter can read as a Kazakh diacritic.
      x: Math.random() < 0.5 ? Math.random() ** 2 * 0.3 : 1 - Math.random() ** 2 * 0.3,
      y: Math.random(),
      radius: 0.7 + Math.random() * 1.3,
      speed: 0.012 + Math.random() * 0.022,
      phase: Math.random() * Math.PI * 2,
    }));
    let frame = 0;
    let last = 0;

    const resize = () => {
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 32) return; // 30 frames a second is enough and saves battery
      const elapsed = Math.min(now - last, 100) / 1000;
      last = now;
      const seconds = now / 1000;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#d9bd86';
      for (const grain of dust) {
        grain.y -= grain.speed * elapsed;
        if (grain.y < -0.02) grain.y = 1.02;
        const x = grain.x + Math.sin(seconds * 0.35 + grain.phase) * 0.02;
        context.globalAlpha = 0.08 + 0.34 * (0.5 + 0.5 * Math.sin(seconds * 0.9 + grain.phase));
        context.beginPath();
        context.arc(x * canvas.width, grain.y * canvas.height, grain.radius * ratio, 0, Math.PI * 2);
        context.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  return enabled ? <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 size-full" /> : null;
}
