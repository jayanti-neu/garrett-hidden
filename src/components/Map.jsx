import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import locations from "../data/locations.json";
import categories from "../data/categories.json";
import useGeolocation from "../hooks/useGeolocation";

const GARRETT_CENTER = [39.5, -79.3];
const DEFAULT_ZOOM = 11;

function getCategoryColor(categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  return cat?.color ?? "#ffffff";
}

export default function Map() {
  const { position, status } = useGeolocation();

  return (
    <MapContainer
      center={GARRETT_CENTER}
      zoom={DEFAULT_ZOOM}
      className="w-full h-full"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
      />
      {locations.map((loc) => (
        <CircleMarker
          key={loc.id}
          center={[loc.lat, loc.lng]}
          radius={8}
          pathOptions={{
            color: getCategoryColor(loc.category),
            fillColor: getCategoryColor(loc.category),
            fillOpacity: 0.9,
          }}
        >
          <Tooltip direction="top" offset={[0, -10]}>
            {loc.name}
          </Tooltip>
        </CircleMarker>
      ))}
      {position && (
        <CircleMarker
          center={[position.lat, position.lng]}
          radius={10}
          pathOptions={{
            color: "#3b82f6",
            fillColor: "#3b82f6",
            fillOpacity: 1,
          }}
        >
          <Tooltip permanent direction="top" offset={[0, -10]}>
            You
          </Tooltip>
        </CircleMarker>
      )}
    </MapContainer>
  );
}
