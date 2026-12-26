import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';
import { useLanguage } from '../lib/language';
import { isTwoGisReachable, twoGisUrl, twoGisWidgetUrl } from '../lib/twoGis';

/**
 * 2GIS map used as a still picture: it ignores touches, so the page scrolls over it and a tap
 * reaches the link below. The drawn plan shows until it is ready, and stays if 2GIS does not answer.
 */
export function MapPreview() {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { once: true, margin: '300px 0px 300px 0px' });
  const [reachable, setReachable] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!near) return;
    let active = true;
    void isTwoGisReachable().then((ok) => active && setReachable(ok));
    return () => {
      active = false;
    };
  }, [near]);

  return (
    <div ref={box} className="relative h-full min-h-100">
      <StreetPlan />
      {reachable && (
        <iframe title={`${eventConfig.venue.name}, 2GIS`} tabIndex={-1} aria-hidden="true" src={twoGisWidgetUrl} onLoad={() => setReady(true)}
          className={`pointer-events-none absolute inset-0 size-full border-0 bg-ivory transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`} />
      )}
    </div>
  );
}

/** Streets around the venue, drawn to scale. Opens the venue in 2GIS. */
function StreetPlan() {
  const { location } = useLanguage().text;
  return (
    <a href={twoGisUrl} target="_blank" rel="noopener noreferrer" aria-label={`${eventConfig.venue.name}: ${location.cta}`}
      className="absolute inset-0 block overflow-hidden bg-[#100e0c]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <g stroke="#F5F0E8" strokeOpacity=".13" strokeWidth="2">
          <path d="M-10 60 H124 M20 -10 V194 M124 40 L260 30 V-10 M260 30 L262 100 H410 M330 100 V191 M94 120 H20 M328 191 V310 M245 192 V310 M245 252 H328 M60 194 V310 M-10 262 H152" />
        </g>
        <g stroke="#C6A56B" strokeOpacity=".4" strokeLinejoin="round">
          <path strokeWidth="4" d="M124 -10 V40 L92 86 L94 194 M152 193 V310" />
          <path strokeWidth="9" strokeOpacity=".3" d="M-10 196 L410 190" />
        </g>
        <path className="map-route" pathLength={1} d="M-10 196 L200 193 V134" stroke="#E4CC9D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="240" y="216" textAnchor="middle" fill="#F5F0E8" fillOpacity=".75" fontSize="12.5">{location.street}</text>
        <circle className="map-ring" cx="200" cy="104" r="26" stroke="#E4CC9D" />
        <g className="map-pin">
          <path d="M200 134 C188 122 174 116 174 100 A26 26 0 1 1 226 100 C226 116 212 122 200 134 Z" fill="#DDC28F" />
          <circle cx="200" cy="100" r="9" fill="#090909" />
        </g>
      </svg>
    </a>
  );
}
