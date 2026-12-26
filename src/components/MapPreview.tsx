import { MapPin } from 'lucide-react';
import { eventConfig } from '../config/event.config';
import { googleMapsEmbedUrl } from '../lib/maps';

/**
 * Live Google map, toned to match the site. The drawn plan underneath shows while it loads,
 * and stays in places that do not allow embedded maps (`live={false}`).
 */
export function MapPreview({ live = true }: { live?: boolean }) {
  return (
    <div className="relative h-full min-h-72 overflow-hidden bg-[#100e0c]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M310 -10 C280 50 345 100 325 160 C308 212 350 250 335 310" stroke="#C6A56B" strokeOpacity=".13" strokeWidth="38" />
        <g stroke="#F5F0E8" strokeOpacity=".1" strokeWidth="1.2">
          <path d="M-10 60 L290 28 M-10 118 L300 92 M-10 232 L305 222 M-10 278 L320 274 M45 -10 L62 310 M112 -10 L124 310 M250 -10 L262 310" />
        </g>
        <g stroke="#C6A56B" strokeOpacity=".38" strokeWidth="2.4">
          <path d="M-10 176 L410 150 M184 -10 L200 310" />
        </g>
        <path className="map-route" pathLength={1} d="M70 310 L62 171.5 L192.5 163.4" stroke="#E4CC9D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {live ? (
        <iframe title={eventConfig.venue.name} src={googleMapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="map-tone absolute inset-0 size-full border-0" />
      ) : (
        <span className="map-pin absolute top-[54%] left-[48%] grid size-14 -translate-x-1/2 -translate-y-full place-items-center rounded-full gold-surface text-night">
          <MapPin size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
