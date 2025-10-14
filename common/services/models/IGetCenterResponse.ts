import { IPagination } from "@/constants/types";

export interface IGetCenterResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  name: string;
  mainPicture: string;
  address: string;
};
