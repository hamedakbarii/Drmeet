"use client";

import { createContext, useContext, useState } from "react";

import {
  getPatientReceptionRecord,
  getPatientReceptionRecordByReceptionId,
} from "@/modules/dashboard/services";

import { ICtxValue } from "./models";
import { IGetPatientReceptionRecordResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordResponse";
import { IGetPatientReceptionRecordByReceptionIdResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IGetPatientReceptionRecordByReceptionIdParams } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdParams";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums/user";

const ReceptionRecordsCtx = createContext<ICtxValue | null>(null);

const ReceptionRecordsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [isSecondaryLoading, setIsSecondaryLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [receptionRecords, setReceptionRecords] =
    useState<IGetPatientReceptionRecordResponse | null>(null);
  const [receptionDetails, setReceptionDetails] =
    useState<IGetPatientReceptionRecordByReceptionIdResponse | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<
    IGetPatientReceptionRecordResponse["list"][number] | null
  >(null);
  const [center, setCenter] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);

  const getReceptionRecords = async () => {
    try {
      setIsLoading(true);

      const data = await getPatientReceptionRecord({
        CenterId: center ? center.value : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setReceptionRecords(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getReceptionRecordByReceptionId = async (
    params: Omit<IGetPatientReceptionRecordByReceptionIdParams, "PatientId">
  ) => {
    try {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)"
        );

      setIsSecondaryLoading(true);

      const res = await getPatientReceptionRecordByReceptionId({
        ...params,
        PatientId: userInfo.user.personalInfo.customId,
      });

      if (!res || !res.data) return;

      const { data } = res;

      setReceptionDetails(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsSecondaryLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      isSecondaryLoading,
      receptionRecords,
      receptionDetails,
      selectedRecord,
      pageNumber,
      center,
    },
    actions: {
      setIsLoading,
      setIsSecondaryLoading,
      setReceptionDetails,
      setCenter,
      setPageNumber,
      setSelectedRecord,
    },
    handlers: { getReceptionRecords, getReceptionRecordByReceptionId },
  };

  return (
    <ReceptionRecordsCtx.Provider value={value}>
      {children}
    </ReceptionRecordsCtx.Provider>
  );
};

const useReceptionRecordsCtx = () => {
  const ctx = useContext(ReceptionRecordsCtx);
  if (!ctx) {
    throw new Error(
      "ReceptionRecordsCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { ReceptionRecordsProvider, useReceptionRecordsCtx };
