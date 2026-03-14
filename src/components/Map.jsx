import { MapContainer, TileLayer, useMap } from "react-leaflet";

const GARRETT_CENTER = [39.5, -79.3];
const DEFAULT_ZOOM = 11;

export default function Map() {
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
    </MapContainer>
  );
}
