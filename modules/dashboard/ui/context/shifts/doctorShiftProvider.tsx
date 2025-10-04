"use client";

import { createContext, useContext, useState } from "react";
import _ from "lodash";

import { getDoctorsShifts } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { IDoctorShiftCtx } from "./interface/IDoctorShiftCtx";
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

const DoctorShiftsCtx = createContext<IDoctorShiftCtx | null>(null);

const DoctorShiftsProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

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
          doctorId: "",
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
      if (!userInfo || userInfo.userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      setIsLoading(true);
      setSelectedShift(null);

      const data = await getDoctorsShifts({
        DoctorId: userInfo.user.personalInfo.id,
      });
      if (!data) return;

      let normalizedData: IShift[] = [];

      if (data.length === 0)
        normalizedData = emptyShiftList.flatMap((s) => s.shifts);
      else
        normalizedData = emptyShiftList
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

  const value: IDoctorShiftCtx = {
    states: { isLoading, shifts, selectedShift },
    actions: { setSelectedShift },
    handlers: { getShifts },
  };

  return <DoctorShiftsCtx value={value}>{children}</DoctorShiftsCtx>;
};

const useDoctorShiftsCtx = () => useContext(DoctorShiftsCtx)!;

export { DoctorShiftsProvider, useDoctorShiftsCtx };
