import { IPagination } from "@/constants/types";

export interface IGetQAResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  centerId: number;
  parentId: number;
  text: string;
  type: string;
  positivePoints: IPoint[];
  negativePoints: IPoint[];
  createDate: string;
  children: IList[] | null;
}

interface IPoint {
  id: number;
  message: string;
}
