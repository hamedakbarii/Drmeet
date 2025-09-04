import { IPagination } from "@/constants/types";

export interface IGetInsurancesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  name: string;
  picture: string | null;
  status: boolean;
  isBaseInsurance: boolean;
};
