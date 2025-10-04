"use client";

import { useParams } from "next/navigation";
import { createContext, useContext, useState } from "react";
import _ from "lodash";

import { getCenterDoctorShifts } from "@/modules/dashboard/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICenterDoctorShiftCtx } from "./interface";
import { WeekDays } from "@/constants/enums/weekDays";
import { ShiftType } from "@/constants/enums/shiftType";
import { User } from "@/constants/enums/user";
import { ICustomGetDoctorsShiftsResponse, IShift } from "./doctorShiftProvider";
import { IGetCenterDoctorShiftsResponse } from "@/modules/dashboard/services/models/IGetCenterDoctorShiftsResponse";

const CenterDoctorShiftsCtx = createContext<ICenterDoctorShiftCtx | null>(null);

const CenterDoctorShiftsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();

  const [isLoading, setIsLoading] = useState(false);
  const [shifts, setShifts] = useState<
    ICustomGetDoctorsShiftsResponse[] | null
  >(null);
  const [doctorInfo, setDoctorInfo] = useState<
    IGetCenterDoctorShiftsResponse["doctorInfo"] | null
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
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);
      setSelectedShift(null);

      const data = await getCenterDoctorShifts({
        CenterId: userInfo.user.id,
        DoctorId: params.doctorId,
      });
      if (!data) return;

      let normalizedData: IShift[] = [];

      if (data.workDays.length === 0)
        normalizedData = emptyShiftList.flatMap((s) => s.shifts);
      else
        normalizedData = emptyShiftList
          .flatMap((s) => s.shifts)
          .map((shift) => {
            const match = data.workDays.find(
              (d) => d.dayOfWeek === shift.dayOfWeek
            );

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
      setDoctorInfo(data.doctorInfo);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICenterDoctorShiftCtx = {
    states: { isLoading, shifts, selectedShift, doctorInfo },
    actions: { setSelectedShift },
    handlers: { getShifts },
  };

  return (
    <CenterDoctorShiftsCtx value={value}>{children}</CenterDoctorShiftsCtx>
  );
};

const useCenterDoctorShiftsCtx = () => useContext(CenterDoctorShiftsCtx)!;

export { CenterDoctorShiftsProvider, useCenterDoctorShiftsCtx };
