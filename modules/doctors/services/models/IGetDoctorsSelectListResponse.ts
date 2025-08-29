import { IPagination } from "@/constants/types";

export interface IGetDoctorsSelectListResponse {
  list: IDoctorItem[];
  pagination: IPagination;
}

type IDoctorItem = {
  id: string;
  remoteDoctorId: number;
  picture: string;
  fullName: string;
};
