"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
  MapContainerProps,
} from "react-leaflet";
import { icon, LatLng, LatLngExpression } from "leaflet";
import L from "leaflet";
import toast from "react-hot-toast";

import { ButtonUI } from "../buttonUI";

import "leaflet/dist/leaflet.css";

interface LocationMarkerProps {
  isSelecting: boolean;
  onSelectedPosition: (position: LatLng) => void;
}
interface SetViewOnLocationProps {
  location: LatLngExpression;
}

export interface MapProps extends MapContainerProps {
  location: LatLngExpression;
  currentLocation: LatLngExpression | null;
  showLocationControlButton?: boolean;
  onLocationChange: Dispatch<SetStateAction<LatLngExpression>>;
  onCurrentLocationChange: Dispatch<SetStateAction<LatLngExpression | null>>;
}

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const LocationMarker = ({
  isSelecting,
  onSelectedPosition,
}: LocationMarkerProps) => {
  const [position, setPosition] = useState<LatLng | null>(null);
  const map = useMapEvents({
    click(event) {
      if (isSelecting) {
        const newPosition = event.latlng;
        setPosition(newPosition);
        onSelectedPosition(newPosition);
      }
    },
  });

  return position ? <Marker position={position} /> : null;
};

const SetViewOnLocation = ({ location }: SetViewOnLocationProps) => {
  const map = useMap();
  useEffect(() => {
    map.setView(location, 13);
  }, [location, map]);

  return null;
};

export default function Map({
  location,
  currentLocation,
  showLocationControlButton,
  onLocationChange,
  onCurrentLocationChange,
  ...props
}: MapProps) {
  const [isSelecting, setIsSelecting] = useState(false);

  const handleUserCurrentLocation = () => {
    setIsSelecting(false);

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        const userLocation = { lat: latitude, lng: longitude };
        onLocationChange(userLocation);
        onCurrentLocationChange(userLocation);
      },
      (error) => {
        toast.error("مشکلی پیش آمده بعداٌ تلاش کنید");
        console.log("ERROR_IN_READING_USER_LOCATION", error);
      }
    );
  };

  const handleSelectedFromMap = () => {
    setIsSelecting(true);

    if (!onCurrentLocationChange) return;
    onCurrentLocationChange(null);
  };

  const customIcon = icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [20, 30],
  });

  return (
    <>
      <MapContainer
        center={location}
        zoom={13}
        scrollWheelZoom={false}
        preferCanvas={false}
        style={{ flex: 1, width: "100%" }}
        {...props}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {currentLocation && !isSelecting && (
          <Marker position={currentLocation} icon={customIcon} />
        )}
        <LocationMarker
          isSelecting={isSelecting}
          onSelectedPosition={onCurrentLocationChange}
        />
        <SetViewOnLocation location={location} />
      </MapContainer>

      {showLocationControlButton && (
        <div className="flex items-center gap-2 absolute right-2 top-2">
          <ButtonUI type="button" onClick={handleUserCurrentLocation}>
            مکان فعلی
          </ButtonUI>
          <ButtonUI type="button" onClick={handleSelectedFromMap}>
            انتخاب دستی
          </ButtonUI>
        </div>
      )}
    </>
  );
}
