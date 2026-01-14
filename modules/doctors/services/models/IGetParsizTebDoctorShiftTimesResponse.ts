import { WeekDays } from "@/constants/enums";

export interface IGetParsizTebDoctorShiftTimesResponse {
  dayOfWeek: WeekDays;
  date: string;
  centerDoctorShiftRangeId: number;
  freeTimes: IFreeTime[];
}

interface IFreeTime {
  shiftId: string;
  time: string;
  reservedBefore: boolean;
}
