import { IPagination } from "@/constants/types";

export interface IGetCenterTypesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  name: string;
};
