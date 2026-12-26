import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';

const { silk } = eventConfig.media;

/**
 * Flowing ivory silk, fixed behind every section below the first screen. The film loops without a seam, loads only when the guest gets near it,
 * and stops whenever it cannot be seen. A still takes its place under reduced motion.
 */
export function SilkBackground() {
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion() || !eventConfig.movingBackground;
  const [portrait] = useState(() => window.matchMedia('(orientation: portrait)').matches);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // The opening photo covers the silk completely at the top of the page.
    const update = () => {
      const past = window.scrollY > window.innerHeight * 0.1;
      setVisible(past);
      if (past) setNear(true);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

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

  const poster = portrait ? silk.posterMobile : silk.posterDesktop;
  const fill = 'absolute inset-0 size-full object-cover';
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img src={poster} alt="" loading="lazy" className={fill} />
      {near && !still && (
        <video ref={video} src={portrait ? silk.videoMobile : silk.videoDesktop} poster={poster} muted loop playsInline preload="auto" disablePictureInPicture className={fill} />
      )}
      <div className="absolute inset-0 bg-champagne/45" />
    </div>
  );
}
