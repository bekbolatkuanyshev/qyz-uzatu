import { ArrowUpRight, MapPin } from 'lucide-react';
import { eventConfig } from '../../config/event.config';
import { useLanguage } from '../../lib/language';
import { googleMapsUrl } from '../../lib/maps';
import { MapPreview } from '../MapPreview';
import { ButtonLink } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { InView } from '../ui/InView';
import { Section } from '../ui/Section';

const { venue } = eventConfig;

export function Location({ liveMap = true }: { liveMap?: boolean }) {
  const { location, address } = useLanguage().text;
  return (
    <Section id="location" heading={location.heading} className="bg-night/50">
      <Reveal delay={0.1} className="mt-14">
        <div className="liquid-glass glass-solid grid overflow-hidden rounded-[1.75rem] md:grid-cols-[1.25fr_1fr]">
          <InView className="map-open">
            <MapPreview live={liveMap} />
          </InView>
          <div className="flex flex-col justify-center px-7 py-10 sm:px-11 sm:py-14">
            <h3 className="font-display text-5xl text-ivory sm:text-6xl">{venue.name}</h3>
            <p className="mt-5 flex items-center gap-2.5 text-[1.0625rem] text-muted">
              <MapPin size={18} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true" />
              {address}
            </p>
            <ButtonLink variant="gold" href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="sheen group mt-9">
              {location.cta}
              <ArrowUpRight size={18} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
            {venue.twoGisUrl && (
              <a href={venue.twoGisUrl} target="_blank" rel="noopener noreferrer"
                className="mt-2 flex min-h-12 items-center justify-center text-base text-ivory/80 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-light">
                {location.twoGis}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
