import { StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useEffect, useRef } from 'react';
import type { Poi } from '../data/pois';
import { POIS, BREDA_REGION } from '../data/pois';

const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#1F355C' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#ffffff' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1A2782' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1A2782' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#2DC2A9' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#C8EDF4' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#13203A' }] },
];

export type MapViewProps = {
  onSelectPoi?: (poi: Poi) => void;
  pois?: Poi[];
  center?: { latitude: number; longitude: number };
};

export default function MapViewNative({ onSelectPoi, pois, center }: MapViewProps) {
  const mapRef = useRef<MapView | null>(null);
  const region: Region = {
    ...BREDA_REGION,
    ...(center
      ? {
          latitude: center.latitude,
          longitude: center.longitude,
        }
      : {}),
  };

  useEffect(() => {
    if (!center || !mapRef.current) return;
    mapRef.current.animateToRegion(
      {
        ...region,
      },
      350
    );
  }, [center?.latitude, center?.longitude]);

  const data = pois && pois.length > 0 ? pois : POIS;

  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFillObject}
      provider={PROVIDER_GOOGLE}
      initialRegion={region}
      customMapStyle={darkMapStyle}
    >
      {data.map((poi) => (
        <Marker
          key={poi.id}
          coordinate={{
            latitude: poi.latitude,
            longitude: poi.longitude,
          }}
          pinColor="#2DC2A9"
          title={poi.name}
          description={poi.address}
          onPress={() => onSelectPoi?.(poi)}
        />
      ))}
    </MapView>
  );
}
