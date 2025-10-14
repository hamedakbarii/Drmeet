import { IPagination } from "@/constants/types";

export interface IGetPatientReservedTimesResponse {
  list: {
    id: number;
    centerId: number;
    centerName: string;
    doctorFullName: string;
    date: Date;
    time: string;
    isVisited: boolean;
  }[];
  pagination: IPagination;
}

// type IList = ;
