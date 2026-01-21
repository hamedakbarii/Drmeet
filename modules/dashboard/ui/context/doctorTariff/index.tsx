"use client";

import { createContext, useContext, useState } from "react";

import {
  getDoctorTariffs,
  getDoctorTariffsById,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { User } from "@/constants/enums";
import { ICtxValue } from "./models";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";
import { IGetDoctorTariffsByIdResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsByIdResponse";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

const DoctorTariffsCtx = createContext<ICtxValue | null>(null);

const DoctorTariffsProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [doctorTariffsList, setDoctorTariffsList] =
    useState<IGetDoctorTariffsResponse | null>(null);
  const [doctorTariff, setDoctorTariff] =
    useState<IGetDoctorTariffsByIdResponse | null>(null);
  const [selectedDoctorTariff, setSelectedDoctorTariff] = useState<
    IGetDoctorTariffsResponse["list"][number] | null
  >(null);
  const [doctor, setDoctor] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getTariffs = async (reset?: boolean) => {
    try {
      getTariffById;
      if (!userInfo || !userInfo.userRoles.includes(User.Center))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedDoctorTariff(null);
      if (reset) {
        setDoctor(null);
      }

      const data = await getDoctorTariffs({
        DoctorId: reset ? undefined : doctor ? doctor.value : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDoctorTariffsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTariffById = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Center))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!selectedDoctorTariff)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getDoctorTariffsById(selectedDoctorTariff.id);
      if (!data) return;

      setDoctorTariff(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_BLOGS_IN_CONTEXT", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      pageNumber,
      doctorTariffsList,
      doctorTariff,
      selectedDoctorTariff,
      doctor,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedDoctorTariff,
      setDoctorTariff,
      setDoctor,
    },
    handlers: {
      getTariffs,
      getTariffById,
    },
  };

  return <DoctorTariffsCtx value={value}> {children}</DoctorTariffsCtx>;
};

const useDoctorTariffsCtx = () => useContext(DoctorTariffsCtx)!;

export { DoctorTariffsProvider, useDoctorTariffsCtx };
