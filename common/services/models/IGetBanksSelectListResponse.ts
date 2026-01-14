import { IPagination } from "@/constants/types";

export interface IGetBanksSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
}
