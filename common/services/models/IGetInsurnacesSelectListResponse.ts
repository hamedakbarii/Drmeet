import { IPagination } from "@/constants/types";

export interface IGetInsurnacesSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
  picture: string | null;
  isBaseInsurance: boolean;
  status: boolean;
}
