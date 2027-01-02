const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

export async function geocodeAddress(address) {
  const url = `${NOMINATIM_URL}?format=json&limit=1&q=${encodeURIComponent(address)}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "food-delivery-platform-student-project",
    },
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Geocoding service responded with ${response.status}`);
  }

  const results = await response.json();
  if (!results.length) {
    return null;
  }

  return {
    latitude: parseFloat(results[0].lat),
    longitude: parseFloat(results[0].lon),
  };
}

export function distanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateEtaMinutes(km) {
  const prepMinutes = 15;
  const avgSpeedKmH = 25;
  return Math.round(prepMinutes + (km / avgSpeedKmH) * 60);
}
