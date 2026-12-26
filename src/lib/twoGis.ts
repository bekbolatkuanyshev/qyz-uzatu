import { eventConfig } from '../config/event.config';

const { city, firmId, lat, lng, zoom } = eventConfig.venue.twoGis;

export const twoGisUrl = `https://2gis.kz/${city}/firm/${firmId}`;

/** 2GIS Static API: a plain picture of the map, centred on the venue. Version 1.0 takes no key. */
export function twoGisImageUrl(width: number, height: number): string {
  const side = (value: number, min: number) => Math.min(1280, Math.max(min, Math.round(value)));
  return `https://static.maps.2gis.com/1.0?s=${side(width, 120)}x${side(height, 90)}@2x&c=${lat},${lng}&z=${zoom}`;
}
