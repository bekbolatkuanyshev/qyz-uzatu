import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../config/event.config';
import { useLanguage } from '../lib/language';
import { twoGisImageUrl, twoGisUrl } from '../lib/twoGis';

/** Still 2GIS map with a pin on the venue; a tap opens 2GIS. The drawn plan stays if the picture does not load. */
export function MapPreview() {
  const { location } = useLanguage().text;
  const box = useRef<HTMLAnchorElement>(null);
  const near = useInView(box, { once: true, margin: '300px 0px 300px 0px' });
  const [src, setSrc] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (near && box.current) setSrc(twoGisImageUrl(box.current.clientWidth, box.current.clientHeight));
  }, [near]);

  return (
    <a ref={box} href={twoGisUrl} target="_blank" rel="noopener noreferrer" aria-label={`${eventConfig.venue.name}: ${location.cta}`}
      className="relative block h-full min-h-100 overflow-hidden bg-[#efe6d8]">
      <span className="absolute inset-0">
        <StreetPlan />
        {src && (
          <span className={`absolute inset-0 transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`}>
            <img src={src} alt="" onLoad={() => setReady(true)} className="size-full object-cover" />
            <svg viewBox="0 0 48 60" aria-hidden="true" className="absolute top-1/2 left-1/2 h-15 w-12 -translate-x-1/2 -translate-y-full drop-shadow-[0_4px_6px_rgb(0_0_0/.45)]">
              <path d="M24 59 C13 45 2 38 2 24 A22 22 0 1 1 46 24 C46 38 35 45 24 59 Z" fill="#3a2115" stroke="#d6c4a8" strokeWidth="2.5" />
              <circle cx="24" cy="24" r="8" fill="#d6c4a8" />
            </svg>
          </span>
        )}
      </span>
    </a>
  );
}

/** Streets around the venue, drawn to scale. */
function StreetPlan() {
  const { location } = useLanguage().text;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
      <g stroke="#3a2115" strokeOpacity=".16" strokeWidth="2">
        <path d="M-10 60 H124 M20 -10 V194 M124 40 L260 30 V-10 M260 30 L262 100 H410 M330 100 V191 M94 120 H20 M328 191 V310 M245 192 V310 M245 252 H328 M60 194 V310 M-10 262 H152" />
      </g>
      <g stroke="#a48d6d" strokeOpacity=".4" strokeLinejoin="round">
        <path strokeWidth="4" d="M124 -10 V40 L92 86 L94 194 M152 193 V310" />
        <path strokeWidth="9" strokeOpacity=".3" d="M-10 196 L410 190" />
      </g>
      <path className="map-route" pathLength={1} d="M-10 196 L200 193 V134" stroke="#8c6047" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="240" y="216" textAnchor="middle" fill="#3a2115" fillOpacity=".85" fontSize="12.5">{location.street}</text>
      <circle className="map-ring" cx="200" cy="104" r="26" stroke="#8c6047" />
      <g className="map-pin">
        <path d="M200 134 C188 122 174 116 174 100 A26 26 0 1 1 226 100 C226 116 212 122 200 134 Z" fill="#7a5038" />
        <circle cx="200" cy="100" r="9" fill="#f5f0e8" />
      </g>
    </svg>
  );
}
