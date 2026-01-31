import { FileExtention } from "@/constants/enums";
import { IPagination } from "@/constants/types";

export interface IGetPatientMedicalFilesResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  file: string;
  fileExtension: FileExtention;
  centerId: number;
  createDate: Date;
  centerName: string;
  galleyImageTypeName: string | null;
};
