const fields = 'rating,userRatingCount,attributions,reviews.rating,reviews.text,reviews.originalText,reviews.authorAttribution,reviews.googleMapsUri';
let inFlight;

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

async function fetchReviews(key, placeId) {
  const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': fields },
    signal: AbortSignal.timeout(5000),
    cache: 'no-store',
  });
  if (!response.ok) return null;
  const place = await response.json();
  const reviews = (place.reviews || []).flatMap((review) => {
    const text = review.originalText?.text || review.text?.text;
    const author = review.authorAttribution;
    if (!text || !author?.displayName) return [];
    return [{
      text,
      language: review.originalText?.languageCode || review.text?.languageCode,
      rating: review.rating,
      author: { name: author.displayName, url: httpsUrl(author.uri), photo: httpsUrl(author.photoUri) },
      url: httpsUrl(review.googleMapsUri),
    }];
  });
  if (!reviews.length || !Number.isFinite(place.rating) || !Number.isInteger(place.userRatingCount)) return null;
  return {
    rating: place.rating,
    count: place.userRatingCount,
    reviews,
    attributions: (place.attributions || []).filter(({ provider }) => provider).map(({ provider, providerUri }) => ({
      name: provider,
      url: httpsUrl(providerUri),
    })),
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();

  const { GOOGLE_PLACES_API_KEY: key, GOOGLE_PLACES_PLACE_ID: placeId } = process.env;
  if (!key || !placeId) return res.status(204).end();

  // Share only overlapping requests. Review content is never retained in a server or CDN cache.
  inFlight ??= fetchReviews(key, placeId).catch(() => null).finally(() => { inFlight = undefined; });
  const result = await inFlight;
  return result ? res.status(200).json(result) : res.status(204).end();
}
