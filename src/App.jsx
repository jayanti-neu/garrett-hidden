import Map from "./components/Map";
import GpsStatus from "./components/GpsStatus";
import useGeolocation from "./hooks/useGeolocation";

export default function App() {
  const { position, status } = useGeolocation();

  return (
    <div className="w-screen h-screen bg-zinc-900 relative">
      <Map />
      <div className="absolute top-4 right-4 z-[1000]">
        <GpsStatus status={status} />
      </div>
    </div>
  );
}
