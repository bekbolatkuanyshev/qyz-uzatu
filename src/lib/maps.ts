import { eventConfig } from '../config/event.config';

const { lat, lng, googlePlaceId } = eventConfig.venue;

export const googleMapsUrl =
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}` +
  (googlePlaceId ? `&query_place_id=${googlePlaceId}` : '');

/** Keyless Google Maps embed. */
export const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=16&hl=kk&output=embed`;
