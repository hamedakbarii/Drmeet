"use client";

import { useState } from "react";
import { LatLngExpression } from "leaflet";
import dynamic from "next/dynamic";

// TODO: Make a reusable component

const Map = dynamic(() => import("@/components/ui/map"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

interface MapProviderProps {
  coordination: LatLngExpression;
}

export const MapProvider = ({ coordination }: MapProviderProps) => {
  const [location, setLocation] = useState<LatLngExpression>(coordination);

  const [currentLocation, setCurrentLocation] =
    useState<LatLngExpression | null>(location);

  return (
    <Map
      location={location}
      currentLocation={currentLocation}
      onLocationChange={setLocation}
      onCurrentLocationChange={setCurrentLocation}
    />
  );
};
