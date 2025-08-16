import { IPagination } from "@/constants/types";

export interface IGetDoctorSlidersResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  title: string;
  imagePath: string;
};
