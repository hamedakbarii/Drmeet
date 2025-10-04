import { IPagination } from "@/constants/types";

export interface IGetCenterDepartmentsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  name:string
};
