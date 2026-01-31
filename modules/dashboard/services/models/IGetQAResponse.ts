import { IPagination } from "@/constants/types";

export interface IGetQAResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  centerId: number;
  text: string;
  question: string;
  status: boolean;
  createDate: string;
}
