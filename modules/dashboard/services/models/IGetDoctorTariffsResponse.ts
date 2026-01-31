import { DoctorServiceType } from "@/constants/enums/doctorServiceType";
import { IPagination } from "@/constants/types";

export interface IGetDoctorTariffsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  doctorName: string;
  serviceName: string;
  percentagePayment: number;
  doctorServiceType: DoctorServiceType;
  isAvailable: boolean;
  price: number;
};
