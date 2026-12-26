import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';

interface Files {
  videoMobile: string;
  videoDesktop: string;
  posterMobile: string;
  posterDesktop: string;
}

/**
 * Slowly flowing silk that fills its parent. The film loops without a seam, loads the first time it is visible
 * and stops whenever it cannot be seen. A still takes its place under reduced motion.
 */
export function SilkFilm({ files, visible }: { files: Files; visible: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion() || !eventConfig.movingBackground;
  const [portrait] = useState(() => window.matchMedia('(orientation: portrait)').matches);
  const [wanted, setWanted] = useState(visible);

  useEffect(() => {
    if (visible) setWanted(true);
  }, [visible]);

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
  }, [visible, wanted, still]);

  const poster = portrait ? files.posterMobile : files.posterDesktop;
  const fill = 'absolute inset-0 size-full object-cover';
  return (
    <>
      <img src={poster} alt="" className={fill} />
      {wanted && !still && (
        <video ref={video} src={portrait ? files.videoMobile : files.videoDesktop} poster={poster} muted loop playsInline preload="auto" disablePictureInPicture className={fill} />
      )}
    </>
  );
}
