import { IPagination } from "@/constants/types";

export interface IGetCenterAppointmentsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  appointmentId: number;
  bankId: number | null;
  centerName: string;
  doctorFullName: string;
  date: string;
  price: number;
  time: string;
  isVisited: boolean;
  transactionId: number | null;
  isPaid: boolean;
}
