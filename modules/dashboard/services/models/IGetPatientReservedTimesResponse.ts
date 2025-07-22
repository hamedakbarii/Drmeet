import { IPagination } from "@/constants/types";

export interface IGetPatientReservedTimesResponse {
  list: {
    id: number;
    centerId: string;
    centerName: string;
    doctorFullName: string;
    date: Date;
    time: string;
    isVisited: boolean;
  }[];
  pagination: IPagination;
}

// type IList = ;
