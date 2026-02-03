import { IPagination } from "@/constants/types";

export interface IGetConsultationRequestsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
}
