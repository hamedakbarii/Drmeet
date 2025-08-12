import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftStatus } from "@/constants/enums/shiftStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";

export interface IEditDoctorShiftBody {
  shiftId: string;
  doctorId: string;
  description?: string;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
}
