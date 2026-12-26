import { useEffect, type RefObject } from 'react';

/**
 * Plays a video while it is on screen. With fadeSeconds > 0 it also fades at both ends
 * and restarts while invisible, for footage that does not loop by itself.
 */
export function useVideoFade(ref: RefObject<HTMLVideoElement>, fadeSeconds: number, enabled: boolean) {
  useEffect(() => {
    const video = ref.current;
    if (!video || !enabled) return;
    let frame = 0;

    const update = () => {
      const { currentTime, duration } = video;
      if (duration && fadeSeconds > 0) {
        const fade = Math.min(fadeSeconds, duration / 3);
        const edge = Math.min(currentTime, duration - currentTime) / fade;
        const t = Math.max(0, Math.min(1, edge));
        video.style.opacity = String(t * t * (3 - 2 * t));
      }
      frame = requestAnimationFrame(update);
    };
    const play = () => void video.play().catch(() => undefined); // blocked autoplay: the poster stays
    const restart = () => {
      video.currentTime = 0;
      play();
    };
    const onVisibility = () => {
      if (!document.hidden && !video.ended) play();
    };

    // Save battery once the hero is off screen.
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : video.pause()));

    video.muted = true;
    video.addEventListener('ended', restart);
    document.addEventListener('visibilitychange', onVisibility);
    observer.observe(video);
    frame = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      video.removeEventListener('ended', restart);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref, fadeSeconds, enabled]);
}
