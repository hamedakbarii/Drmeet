"use client";

import { createContext, useContext, useState } from "react";
import _ from "lodash";

import { getDoctorsShifts } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { WeekDays } from "@/constants/enums/weekDays";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { User } from "@/constants/enums/user";

export type IShift = {
  shiftId: string;
  doctorId: string;
  description: string | null;
  startTime: string | null;
  endTime: string | null;
  meetTime: number | null;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
};
export type ICustomGetDoctorsShiftsResponse = {
  dayOfWeek: WeekDays;
  shifts: IShift[];
};

const ShiftsCtx = createContext<ICtxValue | null>(null);

const ShiftsProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);

  const [isLoading, setIsLoading] = useState(false);
  const [shifts, setShifts] = useState<
    ICustomGetDoctorsShiftsResponse[] | null
  >(null);
  const [selectedShift, setSelectedShift] = useState<IShift | null>(null);

  const emptyShiftList = Object.entries(WeekDays)
    .filter(([, value]) => typeof value === "string")
    .map(([numStr]) => ({
      dayOfWeek: Number(numStr) as WeekDays,
      shifts: Object.entries(ShiftType)
        .filter(([, value]) => typeof value === "number")
        .map(([key, value]) => ({
          shiftId: value.toString(),
          doctorId: user?.personalInfo.id,
          description: null,
          startTime: null,
          endTime: null,
          meetTime: null,
          activityStatus: -1,
          shiftType: value as ShiftType,
          dayOfWeek: Number(numStr) as WeekDays,
        })),
    })) as ICustomGetDoctorsShiftsResponse[];

  const getShifts = async () => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      setIsLoading(true);
      setSelectedShift(null);

      const res = await getDoctorsShifts({
        DoctorId: user.personalInfo.id,
      });
      if (!res || !res.data) return;

      const { data } = res;

      const normalizedData = emptyShiftList
        .flatMap((s) => s.shifts)
        .map((shift) => {
          const match = data.find((d) => d.dayOfWeek === shift.dayOfWeek);

          if (!match) return shift;

          const result = match.shifts.find(
            (s) => shift.shiftType === s.shiftType
          );
          if (!result) return shift;

          return result;
        });

      const groupedByShift = _.groupBy(normalizedData, (s) => s.dayOfWeek);

      const result = Object.entries(groupedByShift).map(([day, shifts]) => ({
        dayOfWeek: Number(day) as WeekDays,
        shifts,
      }));

      setShifts(result);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: { isLoading, shifts, selectedShift },
    actions: { setSelectedShift },
    handlers: { getShifts },
  };

  return <ShiftsCtx value={value}>{children}</ShiftsCtx>;
};

const useShiftsCtx = () => useContext(ShiftsCtx)!;

export { ShiftsProvider, useShiftsCtx };
