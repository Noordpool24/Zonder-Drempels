export type GooglePlacesPhoto = {
  photo_reference: string;
  height: number;
  width: number;
  html_attributions?: string[];
};

export type GooglePlacesOpeningHours = {
  open_now?: boolean;
  weekday_text?: string[];
};

export type GooglePlaceDetails = {
  place_id: string;
  name: string;
  types?: string[];
  rating?: number;
  user_ratings_total?: number;
  formatted_address?: string;
  formatted_phone_number?: string;
  opening_hours?: GooglePlacesOpeningHours;
  photos?: GooglePlacesPhoto[];
};

type PlacesDetailsResponse =
  | { status: 'OK'; result: GooglePlaceDetails }
  | { status: string; error_message?: string; result?: unknown };

const cache = new Map<string, GooglePlaceDetails>();

export function getGooglePlacesApiKey(): string | undefined {
  // Expo supports EXPO_PUBLIC_* env vars across native + web.
  return process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;
}

export function buildPlacesPhotoUrl(args: {
  photoReference: string;
  maxWidth?: number;
  apiKey?: string;
}): string {
  const apiKey = args.apiKey ?? getGooglePlacesApiKey() ?? '';
  const maxWidth = args.maxWidth ?? 900;
  const params = new URLSearchParams({
    maxwidth: String(maxWidth),
    photo_reference: args.photoReference,
    key: apiKey,
  });

  return `https://maps.googleapis.com/maps/api/place/photo?${params.toString()}`;
}

export async function fetchPlaceDetails(placeId: string, signal?: AbortSignal) {
  const cached = cache.get(placeId);
  if (cached) return cached;

  const apiKey = getGooglePlacesApiKey();
  if (!apiKey) {
    throw new Error(
      'Missing Google Places API key. Set EXPO_PUBLIC_GOOGLE_PLACES_API_KEY in your environment.'
    );
  }

  const params = new URLSearchParams({
    place_id: placeId,
    key: apiKey,
    fields: [
      'place_id',
      'name',
      'types',
      'rating',
      'user_ratings_total',
      'formatted_address',
      'formatted_phone_number',
      'opening_hours',
      'photos',
    ].join(','),
  });

  const res = await fetch(
    `https://maps.googleapis.com/maps/api/place/details/json?${params.toString()}`,
    { signal }
  );

  if (!res.ok) {
    throw new Error(`Google Places request failed (${res.status})`);
  }

  const json = (await res.json()) as PlacesDetailsResponse;
  if (json.status !== 'OK' || !('result' in json) || !json.result) {
    throw new Error(json.error_message ?? `Google Places status: ${json.status}`);
  }

  cache.set(placeId, json.result);
  return json.result;
}

