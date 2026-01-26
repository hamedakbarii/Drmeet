import { IPagination } from "@/constants/types";

export interface IGetPatientSelectListResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  firstName: string;
  lastName: string;
  picture: string | null;
};
