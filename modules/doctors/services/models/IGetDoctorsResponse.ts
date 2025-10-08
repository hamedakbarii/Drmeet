import { IPagination } from "@/constants/types";
import { IWorkTypeICONS } from "@/constants/enums/workTypes";

export interface IGetDoctorsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  fullName: string;
  picture?: string;
  expertise: string;
  experienceYears: number;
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
