"use client";

import { createContext, useContext, useState } from "react";
import moment from "jalali-moment";

import { getPatientReservedTimes } from "@/modules/dashboard/services";

import { ICtxValue } from "./models";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";
import { DayRange, utils } from "@hassanmojab/react-modern-calendar-datepicker";

const ReservedTimesCtx = createContext<ICtxValue | null>(null);
const today = utils("fa").getToday();

const ReservedTimesProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [reservedTimes, setReservedTimes] =
    useState<IGetPatientReservedTimesResponse | null>(null);
  const [center, setCenter] = useState<number | null>(null);
  const [date, setDate] = useState<DayRange>({
    from: today,
    to: today,
  });
  const [doctorId, setDoctorId] = useState<number | null>(null);

  const getReservedTimes = async () => {
    try {
      setIsLoading(true);

      const { from, to } = date;
      const From = from
        ? moment(
            `${from.year}/${from.month}/${from.day}`,
            "jYYYY/jMM/jDD"
          ).format("YYYY-M-D")
        : null;
      const UpTo = to
        ? moment(`${to.year}/${to.month}/${to.day}`, "jYYYY/jMM/jDD").format(
            "YYYY-M-D"
          )
        : null;
      const res = await getPatientReservedTimes({
        CenterId: center ?? undefined,
        DoctorId: doctorId ?? undefined,
        From: From ?? undefined,
        UpTo: UpTo ?? undefined,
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
      date,
      doctorId,
    },
    actions: {
      setIsLoading,
      setCenter,
      setPageNumber,
      setDate,
      setDoctorId,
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
