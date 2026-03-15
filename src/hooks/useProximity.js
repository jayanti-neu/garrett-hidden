import { useState, useEffect, useRef } from "react";
import { getNearbyLocations } from "../utils/geo";

export default function useProximity(position, locations) {
  const [nearby, setNearby] = useState([]);
  const dismissedRef = useRef(new Set());

  useEffect(() => {
    if (!position) return;
    const found = getNearbyLocations(locations, position.lat, position.lng);
    setNearby(found);
  }, [position, locations]);

  function dismiss(locationId) {
    dismissedRef.current.add(locationId);
    setNearby((prev) => prev.filter((l) => l.id !== locationId));
  }

  const undismissed = nearby.filter((l) => !dismissedRef.current.has(l.id));

  return { nearby: undismissed, dismiss };
}
