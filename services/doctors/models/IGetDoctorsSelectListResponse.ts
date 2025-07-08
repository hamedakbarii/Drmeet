import { IPagination } from "@/constants/types";

export interface IGetDoctorsSelectListResponse {
  list: IDoctorItem[];
  pagination: IPagination;
}

type IDoctorItem = {
  id: number;
  picture: string;
  fullName: string;
};
