"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorSliders } from "@/common/services";
import { AccessControl } from "@/lib/accessControl";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { IDoctorSlidersCtx } from "./models/IDoctorSlidersCtx";
import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";
import { User } from "@/constants/enums/user";

const DoctorSlidersCtx = createContext<IDoctorSlidersCtx | null>(null);

const DoctorSlidersProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorSlidersList, setDoctorSlidersList] =
    useState<IGetDoctorSlidersResponse | null>(null);
  const [selectedDoctorSlider, setSelectedDoctorSlider] = useState<
    IGetDoctorSlidersResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getSliders = async () => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Doctor],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return;
      }

      setIsLoading(true);
      setSelectedDoctorSlider(null);

      const data = await getDoctorSliders({
        DoctorId: userInfo!.user.personalInfo.customId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDoctorSlidersList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: IDoctorSlidersCtx = {
    states: {
      isLoading,
      pageNumber,
      doctorSlidersList,
      selectedDoctorSlider,
    },
    actions: {
      setPageNumber,
      setSelectedDoctorSlider,
    },
    handlers: {
      getSliders,
    },
  };

  return <DoctorSlidersCtx value={value}> {children}</DoctorSlidersCtx>;
};

const useDoctorSlidersCtx = () => {
  const ctx = useContext(DoctorSlidersCtx);
  if (!ctx) {
    throw new Error(
      "DoctorSlidersCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { DoctorSlidersProvider, useDoctorSlidersCtx };
