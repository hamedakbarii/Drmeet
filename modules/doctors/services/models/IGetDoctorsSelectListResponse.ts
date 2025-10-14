import { IPagination } from "@/constants/types";

export interface IGetDoctorsSelectListResponse {
  list: IDoctorItem[];
  pagination: IPagination;
}

type IDoctorItem = {
  id:number;
  remoteDoctorId: number;
  picture: string;
  fullName: string;
};
