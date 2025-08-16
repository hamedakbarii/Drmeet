"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorSliders } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";
import { User } from "@/constants/enums/user";

const DoctorSlidersCtx = createContext<ICtxValue | null>(null);

const DoctorSlidersProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorSlidersList, setDoctorSlidersList] =
    useState<IGetDoctorSlidersResponse | null>(null);
  const [selectedDoctorSlider, setSelectedDoctorSlider] = useState<
    IGetDoctorSlidersResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getSliders = async () => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );
      setIsLoading(true);
      setSelectedDoctorSlider(null);

      const data = await getDoctorSliders({
        DoctorId: user.personalInfo.id,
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

  const value: ICtxValue = {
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

const useDoctorSlidersCtx = () => useContext(DoctorSlidersCtx)!;

export { DoctorSlidersProvider, useDoctorSlidersCtx };
