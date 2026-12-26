import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';

const { silk } = eventConfig.media;

/**
 * Slowly flowing dusty rose silk, one piece fixed behind the whole page. The film loops without a seam
 * and stops while the tab is hidden. A still takes its place under reduced motion.
 */
export function SilkBackground() {
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion() || !eventConfig.movingBackground;
  const [portrait] = useState(() => window.matchMedia('(orientation: portrait)').matches);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = true;
    element.playbackRate = 1.3;
    const sync = () => {
      if (document.hidden) element.pause();
      else void element.play().catch(() => undefined);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [still]);

  const poster = portrait ? silk.posterMobile : silk.posterDesktop;
  const fill = 'absolute inset-0 size-full object-cover';
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img src={poster} alt="" className={fill} />
      {!still && (
        <video ref={video} src={portrait ? silk.videoMobile : silk.videoDesktop} poster={poster} muted loop playsInline preload="auto" disablePictureInPicture className={fill} />
      )}
    </div>
  );
}
