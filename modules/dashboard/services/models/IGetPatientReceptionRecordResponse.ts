import { IPagination } from "@/constants/types";

export interface IGetPatientReceptionRecordResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  centerId: string;
  centerName: string;
  doctorName: string;
  receptionCustomId: number;
  receptionDate: string;
  receptionId: number;
};
