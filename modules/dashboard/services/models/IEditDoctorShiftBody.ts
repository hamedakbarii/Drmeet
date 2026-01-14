import { ShiftActivityStatus } from "@/constants/enums";
import { ShiftType } from "@/constants/enums";
import { WeekDays } from "@/constants/enums";

export interface IEditDoctorShiftBody {
  centerId?: number;
  doctorId?: number;
  departmentId: number;
  shiftId: number;
  description?: string;
  startTime: string;
  endTime: string;
  meetTime: number;
  activityStatus: ShiftActivityStatus;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
}
