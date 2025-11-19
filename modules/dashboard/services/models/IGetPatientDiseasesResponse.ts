import { IPagination } from "@/constants/types";

export interface IGetPatientDiseasesResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  diseasesId: number;
  patientId: number;
  receptionId: number;
  name: string;
  description: string | null;
  // TODO: Check the type if is null or not
  parentName: string;
}
