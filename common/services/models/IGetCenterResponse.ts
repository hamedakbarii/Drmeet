import { IPagination } from "@/constants/types";

export interface IGetCenterResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  name: string;
  mainPicture: string;
  address: string;
};
