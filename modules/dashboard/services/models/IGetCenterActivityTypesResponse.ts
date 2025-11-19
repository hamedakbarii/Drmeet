import { IPagination } from "@/constants/types";

export interface IGetCenterActivityTypesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  name: string;
};
