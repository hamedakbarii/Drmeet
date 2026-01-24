"use client";

import { createContext, useContext, useState } from "react";

import {
  getDoctorTariffs,
  getDoctorTariffsById,
} from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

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
  const [center, setCenter] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getTariffs = async (reset?: boolean) => {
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
      setSelectedDoctorTariff(null);
      if (reset) {
        setDoctor(null);
      }

      const data = await getDoctorTariffs({
        DoctorId: reset ? undefined : doctor ? doctor.value : undefined,
        CenterId: reset ? undefined : center ? center.value : undefined,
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
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return;
      }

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
      center,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedDoctorTariff,
      setDoctorTariff,
      setDoctor,
      setCenter,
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
