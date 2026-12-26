import { eventConfig } from '../config/event.config';

const { heroPhoto, heroSilk } = eventConfig.media;

/** The still photo behind the first screen. Its edges melt into dusty rose silk. */
export function HeroPhoto() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-linear-to-b from-rose from-80% to-champagne" aria-hidden="true">
      <picture>
        <source media="(orientation: portrait)" srcSet={heroSilk.mobile} />
        <img src={heroSilk.desktop} alt="" className="hero-silk absolute inset-0 size-full object-cover" />
      </picture>
      <picture>
        <source media="(orientation: portrait)" srcSet={heroPhoto.mobile} />
        <img src={heroPhoto.desktop} alt="" className="hero-photo absolute inset-x-0 top-0 h-[60svh] w-full object-cover object-top landscape:h-full landscape:object-[70%_30%]" />
      </picture>
    </div>
  );
}
