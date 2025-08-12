"use client";

import { createContext, useContext, useState } from "react";

import { getDoctorsShifts } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { WeekDays } from "@/constants/enums/weekDays";
import { ShiftStatus } from "@/constants/enums/shiftStatus";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { User } from "@/constants/enums/user";

export type ICustomGetDoctorsShiftsResponse = {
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

const ShiftsCtx = createContext<ICtxValue | null>(null);

const ShiftsProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);

  const [isLoading, setIsLoading] = useState(false);
  const [shifts, setShifts] = useState<
    ICustomGetDoctorsShiftsResponse[] | null
  >(null);
  const [selectedDay, setSelectedDay] =
    useState<ICustomGetDoctorsShiftsResponse | null>(null);

  // TODO: Put user.id
  const emptyShiftList = Object.entries(WeekDays)
    .filter(([, value]) => typeof value === "string")
    .map(([numStr], index) => ({
      shiftId: index.toString(),
      doctorId: "ed59de3d-bdc4-44c3-b936-d95b81f76c11",
      description: null,
      startTime: null,
      endTime: null,
      meetTime: null,
      activityStatus: -1,
      shiftType: 0,
      dayOfWeek: Number(numStr) as WeekDays,
    }));

  const getShifts = async () => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      setIsLoading(true);

      // TODO: Put user.id
      const res = await getDoctorsShifts({
        DoctorId: "ed59de3d-bdc4-44c3-b936-d95b81f76c11",
      });
      if (!res || !res.data) return;

      const { data } = res;

      const shifts = emptyShiftList.map((shift) => {
        const match = data.find((d) => d.dayOfWeek === shift.dayOfWeek);
        if (match) return match;

        return shift;
      });

      setShifts(shifts);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: { isLoading, shifts, selectedDay },
    actions: { setSelectedDay },
    handlers: { getShifts },
  };

  return <ShiftsCtx value={value}>{children}</ShiftsCtx>;
};

const useShiftsCtx = () => useContext(ShiftsCtx)!;

export { ShiftsProvider, useShiftsCtx };
