"use client";

import { useRef } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";
import { getUserDetail } from "@/common/services";
import { editCenterLocation } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { MapUI } from "@/common/ui/map";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";

import { User } from "@/constants/enums/user";
import { LatLngExpression } from "leaflet";

export const LocationForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();
  // TODO: Add userInfo.user.location as defaultValue
  const location = useRef<LatLngExpression>({
    lat: 36.5611,
    lng: 53.0582,
  });

  console.log(location);

  const { onSubmit } = useAbortableSubmit(
    async () => {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!location || !location.current) return;

      if (!("lat" in location.current)) return;

      const res = await editCenterLocation({
        centerId: userInfo.user.id,
        location: {
          latitude: location.current.lat,
          longitude: location.current.lng,
        },
      });

      if (!res) return;

      const { message } = res;
      const userDetail = await getUserDetail();
      if (!userDetail) return null;

      const { data } = userDetail;

      dispatchUserInfo(data);

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  if (!userInfo || userInfo.userType !== User.Center) return;

  return (
    <div className="flex flex-col h-[780px] gap-5 relative">
      <MapUI
        coordination={location.current}
        onChange={(cords) => {
          if (!cords) return;
          location.current = cords;
        }}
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