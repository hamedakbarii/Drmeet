import { IPagination } from "@/constants/types";

export interface IGetCenterSlidersResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  title: string;
  imagePath: string;
  expireDate: string | null;
  status: boolean;
}
