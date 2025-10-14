"use client";

import { createContext, useContext, useState } from "react";

import { getPatientReservedTimes } from "@/modules/dashboard/services";

import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";

const ReservedTimesCtx = createContext<ICtxValue | null>(null);

const ReservedTimesProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [reservedTimes, setReservedTimes] =
    useState<IGetPatientReservedTimesResponse | null>(null);
  const [center, setCenter] = useState<ICustomAutoCompleteOptions<
    string,
    number
  > | null>(null);

  const getReservedTimes = async () => {
    try {
      setIsLoading(true);

      const res = await getPatientReservedTimes({
        CenterId: center ? +center.value : undefined,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!res || !res.data) return;

      const { data } = res;

      const alteredData = {
        ...data,
        list: data.list.map((item, index) => ({
          ...item,
          id: index,
        })),
      };

      setReservedTimes(alteredData);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      reservedTimes,
      pageNumber,
      center,
    },
    actions: {
      setIsLoading,
      setCenter,
      setPageNumber,
    },
    handlers: { getReservedTimes },
  };

  return (
    <ReservedTimesCtx.Provider value={value}>
      {children}
    </ReservedTimesCtx.Provider>
  );
};

const useReservedTimesCtx = () => {
  const ctx = useContext(ReservedTimesCtx);
  if (!ctx) {
    throw new Error(
      "ReservedTimesCtx must be used within a ReservedTimesProvider"
    );
  }
  return ctx;
};

export { ReservedTimesProvider, useReservedTimesCtx };
