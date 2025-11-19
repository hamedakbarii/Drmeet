"use client";

import { createContext, useContext, useState } from "react";

import { getPatientDiseases } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { IGetPatientDiseasesResponse } from "@/modules/dashboard/services/models/IGetPatientDiseasesResponse";
import { ICtxValue } from "./interface";
import { User } from "@/constants/enums/user";

const PatientDiseasesCtx = createContext<ICtxValue | null>(null);

const PatientDiseasesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [diseasesList, setDiseasesList] =
    useState<IGetPatientDiseasesResponse | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<
    IGetPatientDiseasesResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [centerId, setCenterId] = useState<number | null>(null);

  const getDiseaseList = async () => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)"
        );

      setIsLoading(true);

      setSelectedDisease(null);

      const data = await getPatientDiseases({
        PatientId: userInfo.user.personalInfo.userId,
        CenterRemoteId: centerId ?? undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setDiseasesList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DISEASES_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      diseasesList,
      selectedDisease,
      pageNumber,
      centerId,
    },
    actions: {
      setSelectedDisease,
      setPageNumber,
      setCenterId,
    },
    handlers: {
      getDiseaseList,
    },
  };

  return <PatientDiseasesCtx value={value}>{children}</PatientDiseasesCtx>;
};

const usePatientDiseasesCtx = () => {
  const ctx = useContext(PatientDiseasesCtx);
  if (!ctx) {
    throw new Error(
      "PatientDiseasesCtx must be used within a PatientDiseasesProvider"
    );
  }
  return ctx;
};

export { PatientDiseasesProvider, usePatientDiseasesCtx };
