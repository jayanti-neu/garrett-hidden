import { useState } from "react";
import Map from "./components/Map";
import GpsStatus from "./components/GpsStatus";
import ProximityAlert from "./components/ProximityAlert";
import LocationDetail from "./components/LocationDetail";
import LocationList from "./components/LocationList";
import useGeolocation from "./hooks/useGeolocation";
import useProximity from "./hooks/useProximity";
import locations from "./data/locations.json";
import { haversineMeters } from "./utils/geo";

export default function App() {
  const { position, status } = useGeolocation();
  const { nearby, dismiss } = useProximity(position, locations);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showList, setShowList] = useState(false);

  const locationsWithDistance = locations
    .map((loc) => ({
      ...loc,
      distance: position
        ? haversineMeters(position.lat, position.lng, loc.lat, loc.lng)
        : undefined,
    }))
    .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));

  return (
    <div className="w-screen h-screen bg-zinc-900 relative">
      <Map />
      <div className="absolute top-4 right-4 z-[1000]">
        <GpsStatus status={status} />
      </div>
      <div className="absolute bottom-4 left-4 z-[1000]">
        <button
          onClick={() => setShowList(true)}
          className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg"
        >
          📍 All Locations
        </button>
      </div>
      {nearby.length > 0 && !selectedLocation && !showList && (
        <div className="absolute bottom-16 left-4 right-4 z-[1000] flex flex-col gap-2">
          {nearby.map((loc) => (
            <ProximityAlert
              key={loc.id}
              location={loc}
              onExplore={() => setSelectedLocation(loc)}
              onDismiss={() => dismiss(loc.id)}
            />
          ))}
        </div>
      )}
      {showList && (
        <LocationList
          locations={locationsWithDistance}
          onSelect={(loc) => {
            setSelectedLocation(loc);
            setShowList(false);
          }}
        />
      )}
      {selectedLocation && (
        <LocationDetail
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
        />
      )}
    </div>
  );
}
