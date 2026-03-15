import Map from "./components/Map";
import GpsStatus from "./components/GpsStatus";
import useGeolocation from "./hooks/useGeolocation";
import useProximity from "./hooks/useProximity";
import locations from "./data/locations.json";

export default function App() {
  const { position, status } = useGeolocation();
  const { nearby, dismiss } = useProximity(position, locations);

  return (
    <div className="w-screen h-screen bg-zinc-900 relative">
      <Map />
      <div className="absolute top-4 right-4 z-[1000]">
        <GpsStatus status={status} />
      </div>
      {nearby.length > 0 && (
        <div className="absolute bottom-4 left-4 right-4 z-[1000] flex flex-col gap-2">
          {nearby.map((loc) => (
            <div
              key={loc.id}
              className="bg-zinc-800 text-white rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{loc.name}</p>
                <p className="text-xs text-zinc-400">
                  {Math.round(loc.distance)}m away
                </p>
              </div>
              <button
                onClick={() => dismiss(loc.id)}
                className="text-zinc-400 text-sm"
              >
                Dismiss
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
