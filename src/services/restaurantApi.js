const API_BASE_URL = "https://restaurantdata.onrender.com";
const REQUEST_TIMEOUT_MS = 90000;

async function requestJson(path, signal) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const abortRequest = () => controller.abort();
  signal?.addEventListener("abort", abortRequest, { once: true });

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed (${response.status}). Please try again.`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("This request took too long. Please try again.", { cause: error });
    }
    throw new Error(error.message || "Unable to reach the restaurant service.", { cause: error });
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abortRequest);
  }
}

function findArray(payload, keys) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];

  for (const key of keys) {
    if (Array.isArray(payload[key])) return payload[key];
  }

  if (payload.data && payload.data !== payload) {
    return findArray(payload.data, keys);
  }

  return [];
}

function asString(value) {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  return "";
}

function normalizeRestaurant(restaurant, index) {
  const name = asString(
    restaurant.name ?? restaurant.restaurantName ?? restaurant.restaurant_name,
  );

  return {
    id: asString(restaurant.id ?? restaurant._id ?? `${name}-${index}`),
    name: name || "Restaurant",
    address: asString(
      restaurant.address ?? restaurant.streetAddress ?? restaurant.location,
    ),
    city: asString(restaurant.city ?? restaurant.cityName),
    state: asString(restaurant.state ?? restaurant.stateName),
    rating: restaurant.overallRating ?? restaurant.overall_rating ?? restaurant.rating ?? null,
  };
}

export async function getStates(signal) {
  const payload = await requestJson("/states", signal);
  return findArray(payload, ["states", "data"]).map((state) =>
    typeof state === "string" ? state : asString(state.name ?? state.state),
  ).filter(Boolean);
}

export async function getCities(state, signal) {
  const payload = await requestJson(`/cities/${encodeURIComponent(state)}`, signal);
  return findArray(payload, ["cities", "data"]).map((city) =>
    typeof city === "string" ? city : asString(city.name ?? city.city),
  ).filter(Boolean);
}

export async function getRestaurants(state, city, signal) {
  const params = new URLSearchParams({ state, city });
  const payload = await requestJson(`/restaurants?${params.toString()}`, signal);
  return findArray(payload, ["restaurants", "data"]).map(normalizeRestaurant);
}