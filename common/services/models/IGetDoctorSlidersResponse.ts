import { IPagination } from "@/constants/types";

export interface IGetDoctorSlidersResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  title: string;
  imagePath: string;
  expireDate: string | null;
  status: boolean;
};
