import { eventConfig } from '../config/event.config';

const { heroPhoto } = eventConfig.media;

/** The still photo behind the first screen. */
export function HeroPhoto() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-champagne" aria-hidden="true">
      <picture>
        <source media="(orientation: portrait)" srcSet={heroPhoto.mobile} />
        <img src={heroPhoto.desktop} alt="" className="absolute inset-0 size-full object-cover" />
      </picture>
      <div className="hero-shade absolute inset-0" />
    </div>
  );
}
