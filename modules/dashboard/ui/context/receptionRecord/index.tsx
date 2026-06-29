"use client";

import { createContext, useContext, useEffect, useState } from "react";
import moment from "jalali-moment";

import {
  getPatientReceptionRecord,
  getPatientReceptionRecordByReceptionId,
} from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { ICtxValue } from "./models";
import { IGetPatientReceptionRecordResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordResponse";
import { IGetPatientReceptionRecordByReceptionIdResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IGetPatientReceptionRecordByReceptionIdParams } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdParams";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

const ReceptionRecordsCtx = createContext<ICtxValue | null>(null);

const ReceptionRecordsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const { centerSettings } = useAppLocalStorageStore((s) => s);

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
  const [date, setDate] = useState<DayRange>({
    from: null,
    to: null,
  });

  const getReceptionRecords = async () => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles,
      );

      if (!hasAccess || !userInfo) {
        console.error(message);

        return;
      }

      setIsLoading(true);

      const { from, to } = date;
      const From = from
        ? moment(
            `${from.year}/${from.month}/${from.day}`,
            "jYYYY/jMM/jDD",
          ).format("YYYY-M-D")
        : null;
      const UpTo = to
        ? moment(`${to.year}/${to.month}/${to.day}`, "jYYYY/jMM/jDD").format(
            "YYYY-M-D",
          )
        : null;

      const data = await getPatientReceptionRecord({
        // centerId: userInfo.user.personalInfo.customId!,
        PatientId: userInfo.user.personalInfo.customId,
        CenterId: center ? center.value : undefined,
        From: From ?? undefined,
        UpTo: UpTo ?? undefined,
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
    params: Omit<IGetPatientReceptionRecordByReceptionIdParams, "PatientId">,
  ) => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles,
      );

      if (!hasAccess || !userInfo) {
        console.error(message);

        return;
      }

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
      date,
    },
    actions: {
      setIsLoading,
      setIsSecondaryLoading,
      setReceptionDetails,
      setCenter,
      setPageNumber,
      setSelectedRecord,
      setDate,
    },
    handlers: { getReceptionRecords, getReceptionRecordByReceptionId },
  };

  useEffect(() => {
    console.log("--userInfo:", userInfo);
  }, [userInfo]);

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
      "ReceptionRecordsCtx must be used within a ReceptionRecordsProvider",
    );
  }
  return ctx;
};

export { ReceptionRecordsProvider, useReceptionRecordsCtx };
