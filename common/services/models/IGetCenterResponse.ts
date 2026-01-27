import { IPagination } from "@/constants/types";

export interface IGetCenterResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  name: string;
  defaultDoctorId: number | null;
  mainPicture: string;
  address: string;
};
