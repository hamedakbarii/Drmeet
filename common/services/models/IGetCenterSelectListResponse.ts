import { IPagination } from "@/constants/types";

export interface IGetCenterSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
  picture: string | null;
}
