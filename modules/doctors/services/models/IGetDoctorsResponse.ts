import { IPagination } from "@/constants/types";
import { IWorkTypeICONS } from "@/constants/enums";

export interface IGetDoctorsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  fullName: string;
  picture?: string;
  expertiseName: string;
  experienceYears: number;
  defaultCenterId: number | null;
  score: {
    average: number;
    count: number;
  };
  address: {
    addressLine: string;
    city: string;
    province: string;
    latitude?: number;
    longitude?: number;
  };
  appointment: {
    isAppointmentAvailable: boolean;
    nextAvailableAppointment: Date;
  } | null;
  onlineVisit: {
    isOnlineVisitAvailable: boolean;
    price: number;
  };
  workTypes: IWorkType[];
};

type IWorkType = {
  icon: IWorkTypeICONS;
  name: string;
};
