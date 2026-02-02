import { IPagination } from "@/constants/types";

export interface IGetLicensesResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
}
