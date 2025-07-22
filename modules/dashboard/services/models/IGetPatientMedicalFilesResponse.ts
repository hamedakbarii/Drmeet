import { IPagination } from "@/constants/types";

export interface IGetPatientMedicalFilesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {};
