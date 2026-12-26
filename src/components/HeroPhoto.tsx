import { eventConfig } from '../config/event.config';

const { heroPhoto, heroSilk } = eventConfig.media;

/** The still photo behind the first screen. Its edges melt into pale silk. */
export function HeroPhoto() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-champagne" aria-hidden="true">
      <picture>
        <source media="(orientation: portrait)" srcSet={heroSilk.mobile} />
        <img src={heroSilk.desktop} alt="" className="hero-silk absolute inset-0 size-full object-cover" />
      </picture>
      <picture>
        <source media="(orientation: portrait)" srcSet={heroPhoto.mobile} />
        <img src={heroPhoto.desktop} alt="" className="hero-photo absolute inset-0 size-full object-cover" />
      </picture>
    </div>
  );
}
