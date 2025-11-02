import { IPagination } from "@/constants/types";

export interface IGetCenterCommentsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  name: string;
  subject: string;
  email: string;
  text: string;
  score: number;
  status: boolean;
  createAt: string;
}
