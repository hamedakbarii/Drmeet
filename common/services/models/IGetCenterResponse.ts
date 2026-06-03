import { CenterStatus } from "@/constants/enums";
import { IPagination } from "@/constants/types";

export interface IGetCenterResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  cityName: string;
  id: number;
  name: string;
  defaultDoctorId: number | null;
  mainPicture: string;
  address: string;
  centerStatus: CenterStatus;
};
