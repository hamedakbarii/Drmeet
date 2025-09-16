import { IPagination } from "@/constants/types";

export interface IGetIranProvincesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  name: string;
};
