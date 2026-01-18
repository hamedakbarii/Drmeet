import { IPagination } from "@/constants/types";

export interface IGetPatientReservedTimesResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  centerId: number;
  centerName: string;
  doctorFullName: string;
  date: string;
  time: string;
  isVisited: boolean;
  transactionId: number | null;
  isPaid: boolean;
}
