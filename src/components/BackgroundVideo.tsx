import { useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';
import { useVideoFade } from '../hooks/useVideoFade';

const { media } = eventConfig;

export function BackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [portrait] = useState(() => window.matchMedia('(orientation: portrait)').matches);
  const [playing, setPlaying] = useState(false);
  const saveData = Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
  const showVideo = !reduceMotion && !saveData;

  useVideoFade(ref, media.fadeSeconds, showVideo);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ivory" aria-hidden="true">
      <img
        src={portrait ? media.posterMobile : media.posterDesktop}
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      {showVideo && (
        <video
          ref={ref}
          src={portrait ? media.videoMobile : media.videoDesktop}
          autoPlay
          loop={media.fadeSeconds === 0}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 size-full object-cover ${playing ? '' : 'opacity-0'}`}
        />
      )}
      <div className="hero-shade absolute inset-0" />
    </div>
  );
}
