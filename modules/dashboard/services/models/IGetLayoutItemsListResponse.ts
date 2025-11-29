import { IPagination } from "@/constants/types";

export interface IGetLayoutItemsListResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
}
