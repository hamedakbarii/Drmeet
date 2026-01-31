"use client";

import { createContext, useContext, useState } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { getPatientMedicalFiles } from "@/modules/dashboard/services";

import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";

const MedicalFilesCtx = createContext<ICtxValue | null>(null);

const MedicalFilesProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [medicalFiles, setMedicalFiles] =
    useState<IGetPatientMedicalFilesResponse | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<
    IGetPatientMedicalFilesResponse["list"][number] | null
  >(null);
  const [center, setCenter] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);
  const [preview, setPreview] = useState(false);

  const getMedicalFiles = async () => {
    try {
      setSelectedRecord(null);
      setIsLoading(true);

      const data = await getPatientMedicalFiles({
        CenterId: center ? center.value : undefined,
        PatientId: userInfo?.user.personalInfo.customId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setMedicalFiles(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      medicalFiles,
      selectedRecord,
      pageNumber,
      center,
      preview,
    },
    actions: {
      setIsLoading,
      setCenter,
      setPageNumber,
      setSelectedRecord,
      setPreview,
    },
    handlers: { getMedicalFiles },
  };

  return (
    <MedicalFilesCtx.Provider value={value}>
      {children}
    </MedicalFilesCtx.Provider>
  );
};

const useMedicalFilesCtx = () => {
  const ctx = useContext(MedicalFilesCtx);
  if (!ctx) {
    throw new Error(
      "MedicalFilesCtx must be used within a MedicalFilesProvider"
    );
  }
  return ctx;
};

export { MedicalFilesProvider, useMedicalFilesCtx };
