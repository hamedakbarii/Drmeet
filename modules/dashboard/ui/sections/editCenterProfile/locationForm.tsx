"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { editCenterLocation } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { MapUI } from "@/common/ui/map";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";

import { User } from "@/constants/enums/user";
import { LatLngExpression } from "leaflet";

interface LocationFormProps {
  coordination: {
    lat: number;
    lng: number;
  };
  getUserInfo: () => void;
}

export const LocationForm = ({
  coordination,
  getUserInfo,
}: LocationFormProps) => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();
  const location = useRef<LatLngExpression | null>(null);

  const { onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!location || !location.current) return;

      if (!("lat" in location.current)) return;

      const { centerId } = workPlace;
      const res = await editCenterLocation(
        {
          centerId,
          location: {
            latitude: location.current.lat,
            longitude: location.current.lng,
          },
        },
        {
          signal,
        }
      );

      if (!res) return;

      const { message } = res;
      getUserInfo();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  if (!userInfo || !userInfo.userRoles.includes(User.Center)) return;

  return (
    <div className="flex flex-col h-[780px] gap-5 relative">
      <MapUI
        coordination={coordination}
        onChange={(cords) => {
          if (!cords) return;
          location.current = cords;
        }}
        showLocationControlButton
      />

      <div className="flex justify-center items-center gap-2">
        <ButtonUI
          loading={isLoading}
          type="button"
          color="secondary"
          className="!text-base !px-7 !py-1"
          onClick={() => onSubmit()}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>
    </div>
  );
};
