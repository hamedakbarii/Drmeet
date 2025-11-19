"use client";

import { createContext, useContext, useState } from "react";

import { getPatientVitalSigns } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICtxValue } from "./interface";
import { User } from "@/constants/enums/user";
import { IGetPatientVitalSignsResponse } from "@/modules/dashboard/services/models/IGetPatientVitalSignsResponse";

const PatientVitalSignsCtx = createContext<ICtxValue | null>(null);

const PatientVitalSignsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [vitalSignsList, setVitalSignsList] =
    useState<IGetPatientVitalSignsResponse | null>(null);
  const [selectedVitalSign, setSelectedVitalSign] = useState<
    IGetPatientVitalSignsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [centerId, setCenterId] = useState<number | null>(null);

  const getVitalSignsList = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)"
        );

      setIsLoading(true);

      setSelectedVitalSign(null);

      const data = await getPatientVitalSigns({
        PatientId: userInfo.user.personalInfo.userId,
        CenterRemoteId: centerId ?? undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setVitalSignsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DISEASES_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      vitalSignsList,
      selectedVitalSign,
      pageNumber,
      centerId,
    },
    actions: {
      setSelectedVitalSign,
      setPageNumber,
      setCenterId,
    },
    handlers: {
      getVitalSignsList,
    },
  };

  return <PatientVitalSignsCtx value={value}>{children}</PatientVitalSignsCtx>;
};

const usePatientVitalSignsCtx = () => {
  const ctx = useContext(PatientVitalSignsCtx);
  if (!ctx) {
    throw new Error(
      "PatientVitalSignsCtx must be used within a PatientVitalSignsProvider"
    );
  }
  return ctx;
};

export { PatientVitalSignsProvider, usePatientVitalSignsCtx };
