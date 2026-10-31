import { IPagination } from "@/constants/types";

export interface IGetAvailableServicesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  serviceId: number;
  id: number;
  name: string;
  status: boolean;
};
