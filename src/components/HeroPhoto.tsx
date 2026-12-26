import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { eventConfig } from '../config/event.config';
import { SilkFilm } from './SilkFilm';

const { heroPhoto, heroSilk } = eventConfig.media;

/** The still photo on the first screen. Its edges melt into flowing dusty rose silk under the text. */
export function HeroPhoto() {
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-rose" aria-hidden="true">
      <SilkFilm files={heroSilk} visible={visible} />
      <div className="hero-veil absolute inset-0" />
      <picture>
        <source media="(orientation: portrait)" srcSet={heroPhoto.mobile} />
        <img src={heroPhoto.desktop} alt="" className="hero-photo absolute inset-x-0 top-0 h-[60svh] w-full object-cover object-top landscape:h-full landscape:object-[70%_30%]" />
      </picture>
    </div>
  );
}
