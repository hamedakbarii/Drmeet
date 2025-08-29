"use client";

import { useEffect, useState } from "react";
import { LatLngExpression } from "leaflet";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/common/ui/map/map"), {
  ssr: false,
  loading: () => <p>درحال دریافت اطلاعات...</p>,
});

interface MapUIProps {
  coordination: LatLngExpression;
  onChange?: (cords: LatLngExpression | null) => void;
}

export const MapUI = ({ coordination, onChange }: MapUIProps) => {
  const [location, setLocation] = useState<LatLngExpression>(coordination);

  const [currentLocation, setCurrentLocation] =
    useState<LatLngExpression | null>(location);

  useEffect(() => {
    onChange?.(currentLocation);
  }, [currentLocation]);

  return (
    <Map
      location={location}
      currentLocation={currentLocation}
      onLocationChange={setLocation}
      onCurrentLocationChange={setCurrentLocation}
      showLocationControlButton
    />
  );
};
