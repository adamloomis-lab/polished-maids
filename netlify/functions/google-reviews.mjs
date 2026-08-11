// Live Google reviews via Places API. Client falls back to the static list in
// client/src/lib/reviews.ts when this returns { source: "static-fallback" }.
//
// Required env vars (set in Netlify → Site → Env vars):
//   GOOGLE_PLACES_API_KEY  — shared ALM key
//   GOOGLE_PLACES_PLACE_ID — the specific Polished Maids Google Business place_id
//
// While either is unset the function returns 200 + fallback signal so the site
// keeps rendering. No 500s during rollout.

const CACHE_TTL_SECONDS = 6 * 60 * 60; // 6h edge cache

export default async () => {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACES_PLACE_ID;

  const fallback = () =>
    new Response(JSON.stringify({ source: "static-fallback", reviews: null, rating: null, count: null }), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "cache-control": `public, s-maxage=${CACHE_TTL_SECONDS}`,
      },
    });

  if (!key || !placeId) return fallback();

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
    url.searchParams.set("place_id", placeId);
    url.searchParams.set("fields", "reviews,rating,user_ratings_total,name");
    url.searchParams.set("reviews_sort", "newest");
    url.searchParams.set("key", key);

    const resp = await fetch(url);
    if (!resp.ok) return fallback();
    const data = await resp.json();

    if (data.status !== "OK" || !data.result) return fallback();

    const reviews = (data.result.reviews || [])
      .filter((r) => r && r.text && r.author_name)
      .map((r) => ({
        name: r.author_name,
        text: r.text,
        stars: r.rating ?? 5,
      }));

    return new Response(
      JSON.stringify({
        source: "google",
        reviews,
        rating: data.result.rating ?? null,
        count: data.result.user_ratings_total ?? null,
      }),
      {
        status: 200,
        headers: {
          "content-type": "application/json",
          "cache-control": `public, s-maxage=${CACHE_TTL_SECONDS}`,
        },
      },
    );
  } catch {
    return fallback();
  }
};

export const config = { path: "/api/google-reviews" };
