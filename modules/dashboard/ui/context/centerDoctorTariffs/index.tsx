"use client";

import { createContext, useContext, useState } from "react";
import { useParams } from "next/navigation";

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

const CenterDoctorTariffsCtx = createContext<ICtxValue | null>(null);

const CenterDoctorTariffsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();

  const [isLoading, setIsLoading] = useState(false);
  const [tariffsList, setTariffsList] =
    useState<IGetDoctorTariffsResponse | null>(null);
  const [tariff, setTariff] = useState<IGetDoctorTariffsByIdResponse | null>(
    null
  );
  const [selectedTariff, setSelectedTariff] = useState<
    IGetDoctorTariffsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);

  const getTariffs = async () => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return;
      }
      if (!userInfo) return;

      setIsLoading(true);
      setSelectedTariff(null);

      const data = await getDoctorTariffs({
        DoctorId: +params.doctorId,
        CenterId: userInfo.user.personalInfo.customId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setTariffsList(data);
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

      if (!selectedTariff)
        return console.error("Center ServiceId is not passed!");

      setIsLoading(true);

      const data = await getDoctorTariffsById(selectedTariff.id);
      if (!data) return;

      setTariff(data);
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
      tariffsList,
      tariff,
      selectedTariff,
    },
    actions: {
      setIsLoading,
      setPageNumber,
      setSelectedTariff,
      setTariff,
    },
    handlers: {
      getTariffs,
      getTariffById,
    },
  };

  return (
    <CenterDoctorTariffsCtx value={value}> {children}</CenterDoctorTariffsCtx>
  );
};

const useCenterDoctorTariffsCtx = () => useContext(CenterDoctorTariffsCtx)!;

export { CenterDoctorTariffsProvider, useCenterDoctorTariffsCtx };
