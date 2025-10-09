import { IPagination } from "@/constants/types";

export interface IGetDoctorTariffsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  doctorName: string;
  serviceName: string;
  price: number;
};
