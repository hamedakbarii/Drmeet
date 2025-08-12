import { IPagination } from "@/constants/types";

export interface IGetDoctorBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  title: string;
  text: string;
  tags: string[];
  picture?: string;
  createDate: string;
};
