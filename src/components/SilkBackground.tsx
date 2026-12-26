import { useEffect, useState } from 'react';
import { eventConfig } from '../config/event.config';
import { SilkFilm } from './SilkFilm';

/** Ivory silk, fixed behind every section below the first screen. */
export function SilkBackground() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // The first screen covers this silk completely at the top of the page.
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.1);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <SilkFilm files={eventConfig.media.silk} visible={visible} />
      <div className="absolute inset-0 bg-champagne/45" />
    </div>
  );
}
