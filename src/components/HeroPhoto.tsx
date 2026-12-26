import { eventConfig } from '../config/event.config';

const { heroPhoto } = eventConfig.media;

/** The still photo on the first screen. Its edges melt into the silk that flows behind the whole page. */
export function HeroPhoto() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-veil absolute inset-0" />
      <picture>
        <source media="(orientation: portrait)" srcSet={heroPhoto.mobile} />
        <img src={heroPhoto.desktop} alt="" className="hero-photo absolute inset-0 size-full object-cover object-top landscape:object-[70%_30%]" />
      </picture>
    </div>
  );
}
