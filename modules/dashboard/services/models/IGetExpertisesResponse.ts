import { IPagination } from "@/constants/types";

export interface IGetExpertisesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  name: string;
};
