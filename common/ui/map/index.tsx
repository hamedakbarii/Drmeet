"use client";

import { useEffect, useState } from "react";
import { LatLngExpression } from "leaflet";
import dynamic from "next/dynamic";

import { ICONS } from "@/constants/icons";

const Map = dynamic(() => import("@/common/ui/map/map"), {
  ssr: false,
  loading: () => (
    <p className="w-full h-full flex items-center justify-center gap-2">
      درحال دریافت اطلاعات نقشه
      <ICONS.Loader className="size-5 animate-spin" />
    </p>
  ),
});

interface MapUIProps {
  coordination: LatLngExpression;
  onChange?: (cords: LatLngExpression | null) => void;
  showLocationControlButton?: boolean;
}

export const MapUI = ({
  coordination,
  onChange,
  showLocationControlButton,
}: MapUIProps) => {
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
      showLocationControlButton={showLocationControlButton}
    />
  );
};
