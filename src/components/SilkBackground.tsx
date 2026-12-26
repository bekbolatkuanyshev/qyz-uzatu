import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';

const { silk } = eventConfig.media;

interface Props {
  tone: keyof typeof silk;
  /** `page`: fixed behind every dark section. `section`: fills its own section. */
  scope: 'page' | 'section';
}

/**
 * Flowing silk. The film loops without a seam, loads only when the guest gets near it,
 * and stops whenever it cannot be seen. A still takes its place under reduced motion.
 */
export function SilkBackground({ tone, scope }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion() || !eventConfig.movingBackground;
  const [portrait] = useState(() => window.matchMedia('(orientation: portrait)').matches);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const files = silk[tone];

  useEffect(() => {
    if (scope === 'page') {
      // The opening photo covers this one completely at the top of the page.
      const update = () => {
        const past = window.scrollY > window.innerHeight * 0.9;
        setVisible(past);
        if (past) setNear(true);
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      return () => window.removeEventListener('scroll', update);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: '200px 0px' },
    );
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [scope]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = true;
    element.playbackRate = 1.3;
    const sync = () => {
      if (visible && !document.hidden) void element.play().catch(() => undefined);
      else element.pause();
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [visible, near, still]);

  const poster = portrait ? files.posterMobile : files.posterDesktop;
  const fill = 'absolute inset-0 size-full object-cover';
  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none inset-0 -z-10 overflow-hidden ${scope === 'page' ? 'fixed' : 'absolute'}`}>
      <img src={poster} alt="" loading="lazy" className={fill} />
      {near && !still && (
        <video ref={video} src={portrait ? files.videoMobile : files.videoDesktop} poster={poster} muted loop playsInline preload="auto" disablePictureInPicture className={fill} />
      )}
    </div>
  );
}
