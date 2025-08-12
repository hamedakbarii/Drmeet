import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftStatus } from "@/constants/enums/shiftStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";

// TODO: Add proper type
export interface IGetDoctorsShiftsResponse {
  shiftId: string;
  doctorId: string;
  description: string;
  startTime: string;
  endTime: string;
  meetTime: number;
  status: ShiftStatus;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
}
