import { IPagination } from "@/constants/types";

export interface IGetPatientReservedTimesResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  appointmentId: number;
  centerId: number;
  centerName: string;
  doctorFullName: string;
  date: string;
  time: string;
  isVisited: boolean;
  price: number;
  transactionId: number | null;
  bankId: number;
  isPaid: boolean;
}
