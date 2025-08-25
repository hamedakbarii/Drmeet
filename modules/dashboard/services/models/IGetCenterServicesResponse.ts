import { IPagination } from "@/constants/types";

export interface IGetCenterServicesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  name: string;
  status: boolean;
};
