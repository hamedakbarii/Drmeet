import { IPagination } from "@/constants/types";

export interface IGetDoctorConsultationsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  serviceAvailable: string;
  doctorId: number;
  doctorName: string;
  price: number;
  percentagePayment: number;
  status: boolean;
}
