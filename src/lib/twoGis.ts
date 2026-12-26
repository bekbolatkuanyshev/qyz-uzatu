import { eventConfig } from '../config/event.config';

const { city, firmId, lat, lng, zoom } = eventConfig.venue.twoGis;
const HOST = 'https://widgets.2gis.com';

export const twoGisUrl = `https://2gis.kz/${city}/firm/${firmId}`;

/** The official 2GIS "company on the map" widget. It needs no key. */
export const twoGisWidgetUrl = `${HOST}/widget?type=firmsonmap&options=${encodeURIComponent(
  JSON.stringify({ pos: { lat, lon: lng, zoom }, opt: { city }, org: firmId }),
)}`;

/**
 * The widget server does not answer from every country. A frame cannot tell us that it failed,
 * so the widget's own small loader script is requested first.
 */
export function isTwoGisReachable(timeoutMs = 8000): Promise<boolean> {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    const finish = (ok: boolean) => {
      window.clearTimeout(timer);
      script.onload = script.onerror = null;
      resolve(ok);
    };
    const timer = window.setTimeout(() => finish(false), timeoutMs);
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    script.async = true;
    script.src = `${HOST}/js/DGWidgetLoader.js`;
    document.head.append(script);
  });
}
