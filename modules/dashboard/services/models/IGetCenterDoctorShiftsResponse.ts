import { ShiftActivityStatus } from "@/constants/enums";
import { ShiftType } from "@/constants/enums";
import { WeekDays } from "@/constants/enums";

export interface IGetCenterDoctorShiftsResponse {
  doctorInfo: IDoctorInfo;
  workDays: IWorkDay[];
}

type IDoctorInfo = {
  fullName: string;
};

type IWorkDay = {
  dayOfWeek: WeekDays;
  shifts: IShift[];
};

type IShift = {
  shiftId: number;
  doctorId: number;
  description: string | null;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
};
