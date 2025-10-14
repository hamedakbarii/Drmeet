import { IPagination } from "@/constants/types";

export interface IGetAvailableServicesSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = { id: number; name: string; status: boolean };
