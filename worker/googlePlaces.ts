import { safeHttpsUrl } from '../lib/site';
import type { GoogleReview, Place, Port } from '../lib/types';
import { env, fetchJson } from './util';

/**
 * Google Places API (New).
 * - Top-5-Reviews (Places liefert max. 5 Reviews je Ort) + beliebte Geschäfte in Terminalnähe.
 * - Laut Google-Bedingungen dürfen Places-Inhalte (außer place_id) nur begrenzt gecacht werden;
 *   der tägliche Refresh hält die Daten innerhalb dieser Frist.
 * - Anzeige mit "Powered by Google" + Link zu google_maps_uri (siehe Hafenseite).
 */

const BASE = 'https://places.googleapis.com/v1';

interface SearchTextResponse {
  places?: Array<{
    id: string;
    displayName?: { text: string };
    googleMapsUri?: string;
    rating?: number;
    editorialSummary?: { text: string };
  }>;
}

interface PlaceDetails {
  id: string;
  googleMapsUri?: string;
  reviews?: Array<{
    rating?: number;
    publishTime?: string;
    googleMapsUri?: string;
    text?: { text?: string; languageCode?: string };
    authorAttribution?: { displayName?: string };
  }>;
}

function headers(fieldMask: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': env('GOOGLE_PLACES_API_KEY'),
    'X-Goog-FieldMask': fieldMask,
  };
}

export function hasGoogleKey(): boolean {
  return env('GOOGLE_PLACES_API_KEY') !== '';
}

export interface GoogleResult {
  placeId?: string;
  mapsUri?: string;
  reviews: GoogleReview[];
  shops: Place[];
}

export async function fetchGoogleData(port: Port): Promise<GoogleResult> {
  const result: GoogleResult = { reviews: [], shops: [] };

  // 1) Hafen-/Terminal-Ort finden
  const found = await fetchJson<SearchTextResponse>(`${BASE}/places:searchText`, {
    method: 'POST',
    headers: headers('places.id,places.displayName,places.googleMapsUri'),
    body: JSON.stringify({ textQuery: `${port.name} cruise terminal`, languageCode: 'en', pageSize: 1 }),
  });
  const place = found.places?.[0];
  if (!place) return result;
  result.placeId = place.id;
  result.mapsUri = safeHttpsUrl(place.googleMapsUri) || undefined;

  // 2) Details inkl. Reviews
  const details = await fetchJson<PlaceDetails>(`${BASE}/places/${encodeURIComponent(place.id)}?languageCode=en`, {
    headers: headers('id,googleMapsUri,reviews'),
  });
  const mapsUri = safeHttpsUrl(details.googleMapsUri) || safeHttpsUrl(place.googleMapsUri) || port.mapsUri;
  result.mapsUri = mapsUri;

  const reviews = (details.reviews ?? [])
    .filter((r) => (r.text?.text ?? '').trim() !== '')
    .sort(
      (a, b) =>
        (b.rating ?? 0) - (a.rating ?? 0) || (b.publishTime ?? '').localeCompare(a.publishTime ?? ''),
    )
    .slice(0, 5);

  result.reviews = reviews.map((r, i) => ({
    rank: i + 1,
    author: r.authorAttribution?.displayName ?? '',
    rating: r.rating ?? 0,
    text: { en: (r.text?.text ?? '').trim() },
    mapsUri: safeHttpsUrl(r.googleMapsUri) || mapsUri,
    publishTime: r.publishTime,
    isSample: false,
  }));

  // 3) Beliebte Geschäfte in Terminalnähe
  try {
    const shops = await fetchJson<SearchTextResponse>(`${BASE}/places:searchText`, {
      method: 'POST',
      headers: headers('places.id,places.displayName,places.googleMapsUri,places.rating,places.editorialSummary'),
      body: JSON.stringify({
        textQuery: `shops and boutiques near ${port.name} cruise terminal`,
        languageCode: 'en',
        pageSize: 5,
        minRating: 4.0,
      }),
    });
    result.shops = (shops.places ?? []).slice(0, 5).map((s) => ({
      name: s.displayName?.text ?? '',
      mapsUri: safeHttpsUrl(s.googleMapsUri) || undefined,
      text: {
        en: s.editorialSummary?.text ?? `Rated ${s.rating?.toFixed(1) ?? '–'}/5 on Google Maps.`,
      },
    }));
    result.shops = result.shops.filter((s) => s.name);
  } catch (err) {
    console.warn(`[google] Shops für ${port.slug} nicht abrufbar:`, (err as Error).message);
  }

  return result;
}
