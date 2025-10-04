import { IGender } from "@/constants/enums/gender";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";
import { Gender, IPagination } from "@/constants/types";

export interface IGetCenterDoctorsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string;
  mobile: string;
  bio: string | null;
  gender: IGender;
  expertiseName: string;
  status: boolean;
  departments: IDepartment[];
  shifts: IShift[];
};

type IDepartment = {
  id: number;
  name: string;
  status: boolean;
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
