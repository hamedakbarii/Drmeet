import { ShiftActivityStatus } from "@/constants/enums";
import { ShiftType } from "@/constants/enums";
import { WeekDays } from "@/constants/enums";

export interface IGetDoctorsShiftsResponse {
  dayOfWeek: WeekDays;
  shifts: IShift[];
}

type IShift = {
  shiftId: number;
  doctorId: number;
  description: string;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
};
