export function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

export function getLocationById(locations, id) {
  return locations.find((l) => l.id === id) ?? null;
}

export function getLocationsByCategory(locations, category) {
  return locations.filter((l) => l.category === category);
}

export function getNearbyLocations(locations, userLat, userLng) {
  return locations
    .map((l) => ({
      ...l,
      distance: haversineMeters(userLat, userLng, l.lat, l.lng),
    }))
    .filter((l) => l.distance <= l.proximityRadius)
    .sort((a, b) => a.distance - b.distance);
}
