import { IPagination } from "@/constants/types";

export interface IGetFeedBackResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  centerId: number;
  parentId: number;
  text: string;
  type: string;
  status: boolean;
  positivePoints: IPoint[];
  negativePoints: IPoint[];
  createDate: string;
  children: IList[] | null;
}

interface IPoint {
  id: number;
  message: string;
}
