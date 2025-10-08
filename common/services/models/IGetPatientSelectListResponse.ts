import { IPagination } from "@/constants/types";

export interface IGetPatientSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  fullName: string;
};
