import { IPagination } from "@/constants/types";

export interface IGetCenterDoctorsSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  remoteDoctorId: number;
  fullName: string;
  expertise: string;
  picture: string | null;
}
