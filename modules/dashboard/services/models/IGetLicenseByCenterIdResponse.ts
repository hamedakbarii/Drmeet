import { IPagination } from "@/constants/types";

export interface IGetLicenseByCenterIdResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
}
