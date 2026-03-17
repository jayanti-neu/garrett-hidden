import { useState } from "react";
import Map from "./components/Map";
import GpsStatus from "./components/GpsStatus";
import ProximityAlert from "./components/ProximityAlert";
import LocationDetail from "./components/LocationDetail";
import useGeolocation from "./hooks/useGeolocation";
import useProximity from "./hooks/useProximity";
import locations from "./data/locations.json";

export default function App() {
  const { position, status } = useGeolocation();
  const { nearby, dismiss } = useProximity(position, locations);
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div className="w-screen h-screen bg-zinc-900 relative">
      <Map />
      <div className="absolute top-4 right-4 z-[1000]">
        <GpsStatus status={status} />
      </div>
      {nearby.length > 0 && !selectedLocation && (
        <div className="absolute bottom-4 left-4 right-4 z-[1000] flex flex-col gap-2">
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
      {selectedLocation && (
        <LocationDetail
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
        />
      )}
    </div>
  );
}
