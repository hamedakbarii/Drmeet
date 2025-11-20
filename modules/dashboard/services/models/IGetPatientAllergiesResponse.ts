import { IPagination } from "@/constants/types";

export interface IGetPatientAllergiesResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  allergiesGroupId: number | null;
  allergiesSignId: number;
  allergiesGroupTitle: string | null;
  allergiesSignTitle: string;
  comment: string | null;
}
