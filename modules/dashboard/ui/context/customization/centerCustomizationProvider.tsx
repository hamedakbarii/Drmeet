"use client";

import { createContext, useContext, useState } from "react";

import { getLayoutItemsList } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICenterCustomizationCtx } from "./models/ICenterCustomizationCtx";
import { User } from "@/constants/enums/user";
import { IGetLayoutItemsListResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsListResponse";

const CenterCustomizationCtx = createContext<ICenterCustomizationCtx | null>(null);

/** @internal */

const CenterCustomizationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [layoutItemsList, setLayoutItemsList] =
    useState<IGetLayoutItemsListResponse | null>(null);
  const [selectedlayoutItem, setSelectedlayoutItem] = useState<
    IGetLayoutItemsListResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [doctorId, setDoctorId] = useState<number | null>(null);

  const getLayoutItems = async () => {
    try {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const { centerId } = workPlace;

      setIsLoading(true);

      const data = await getLayoutItemsList({
        CenterId: centerId,
        DoctorId: doctorId ?? undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setLayoutItemsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_LAYOUT_ITEMS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICenterCustomizationCtx = {
    states: {
      isLoading,
      layoutItemsList,
      pageNumber,
      doctorId,
      selectedlayoutItem,
    },
    actions: { setPageNumber, setDoctorId, setSelectedlayoutItem },
    handlers: { getLayoutItems },
  };

  return (
    <CenterCustomizationCtx value={value}>{children}</CenterCustomizationCtx>
  );
};

const useCenterCustomizationCtx = () => {
  const ctx = useContext(CenterCustomizationCtx);
  if (!ctx) {
    throw new Error(
      "CenterCustomizationCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { CenterCustomizationProvider, useCenterCustomizationCtx };
