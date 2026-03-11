import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import type { Poi } from '../data/pois';
import { POIS, BREDA_CENTER } from '../data/pois';

// Custom marker icon (accent color) - avoids CDN/icon loading issues
const markerIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 24px; height: 24px;
      background: #2DC2A9;
      border: 2px solid #1A2782;
      border-radius: 50%;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

export type MapViewProps = {
  onSelectPoi?: (poi: Poi) => void;
  pois?: Poi[];
  center?: { latitude: number; longitude: number };
};

export default function MapView({ onSelectPoi, pois, center }: MapViewProps) {
  const [map, setMap] = useState<L.Map | null>(null);
  const defaultCenter: [number, number] = [BREDA_CENTER.latitude, BREDA_CENTER.longitude];
  const currentCenter: [number, number] = center
    ? [center.latitude, center.longitude]
    : defaultCenter;

  useEffect(() => {
    if (!map || !center) return;
    map.setView([center.latitude, center.longitude], map.getZoom(), {
      animate: true,
    });
  }, [center?.latitude, center?.longitude, map]);

  const data = pois && pois.length > 0 ? pois : POIS;

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <MapContainer
        center={currentCenter}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        whenCreated={setMap}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {data.map((poi) => (
          <Marker
            key={poi.id}
            position={[poi.latitude, poi.longitude]}
            icon={markerIcon}
            eventHandlers={{
              click: () => onSelectPoi?.(poi),
            }}
          >
            <Popup>
              <strong>{poi.name}</strong>
              <br />
              {poi.address}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
