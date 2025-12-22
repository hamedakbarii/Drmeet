"use client";

import { createContext, useContext, useState } from "react";

import { getCenterSliders } from "@/common/services";
import { AccessControl } from "@/lib/accessControl";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICenterSlidersCtx } from "./models/ICenterSlidersCtx";
import { User } from "@/constants/enums/user";
import { IGetCenterSlidersResponse } from "@/common/services/models/IGetCenterSlidersResponse";

const CenterSlidersCtx = createContext<ICenterSlidersCtx | null>(null);

const CenterSlidersProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [centerSlidersList, setCenterSlidersList] =
    useState<IGetCenterSlidersResponse | null>(null);
  const [selectedCenterSlider, setSelectedCenterSlider] = useState<
    IGetCenterSlidersResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getSliders = async () => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return;
      }

      setIsLoading(true);
      setSelectedCenterSlider(null);

      const data = await getCenterSliders({
        CenterId: userInfo!.user.personalInfo.customId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setCenterSlidersList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICenterSlidersCtx = {
    states: {
      isLoading,
      pageNumber,
      centerSlidersList,
      selectedCenterSlider,
    },
    actions: {
      setPageNumber,
      setSelectedCenterSlider,
    },
    handlers: {
      getSliders,
    },
  };

  return <CenterSlidersCtx value={value}> {children}</CenterSlidersCtx>;
};

const useCenterSlidersCtx = () => {
  const ctx = useContext(CenterSlidersCtx);
  if (!ctx) {
    throw new Error(
      "CenterSlidersCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { CenterSlidersProvider, useCenterSlidersCtx };
