import { IPagination } from "@/constants/types";

export interface IGetInsurancesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  name: string;
  picture: string | null;
  status: boolean;
  isBaseInsurance: boolean;
};
