import { IPagination } from "@/constants/types";

export interface IGetPatientSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  fullName: string;
};
