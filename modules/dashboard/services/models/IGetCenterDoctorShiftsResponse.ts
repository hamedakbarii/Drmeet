import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";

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
  shiftId: string;
  doctorId: string;
  description: string | null;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
};
