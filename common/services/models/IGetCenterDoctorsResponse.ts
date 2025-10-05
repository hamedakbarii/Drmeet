import { IGender } from "@/constants/enums/gender";
import { ShiftType } from "@/constants/enums/shiftType";
import { WeekDays } from "@/constants/enums/weekDays";
import { IPagination } from "@/constants/types";

export interface IGetCenterDoctorsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  picture: string | null;
  fullName: string;
  phoneNumber: string;
  mobile: string;
  gender: IGender;
  expertiseName: string;
  status: boolean;
  departments: IDepartment[];
  shifts: IShift[];
  services: IService[];
};

type IDepartment = {
  id: number;
  name: string;
  status: boolean;
};

type IShift = {
  shiftId: string;
  doctorId: string;
  startTime: string;
  endTime: string;
  shiftType: ShiftType;
  dayOfWeek: WeekDays;
};

type IService = {
  id: string;
  name: string;
  status: boolean;
};
