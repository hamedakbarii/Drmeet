import { IPagination } from "@/constants/types";

export interface IGetDoctorAvailableServicesResponse {
  doctorInfo: IDoctorInfo;
  service: {
    list: IService[];
    pagination: IPagination;
  };
}

type IDoctorInfo = {
  fullName: string;
};

type IService = {
  id: number;
  name: string;
  status: boolean;
};
