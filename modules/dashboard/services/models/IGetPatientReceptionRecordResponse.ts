import { IPagination } from "@/constants/types";

export interface IGetPatientReceptionRecordResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  patientShare: any;
  insuranceShare: any;
  servicesTitle: any;
  centerId: number;
  centerName: string;
  doctorName: string;
  receptionCustomId: number;
  receptionDate: string;
  receptionId: number;
};
