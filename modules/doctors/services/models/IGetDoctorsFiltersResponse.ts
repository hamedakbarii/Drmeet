import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";

export interface IGetDoctorsFiltersResponse {
  centerTypes: ICenterType[];
  days: IDay[];
  expertises: IGetExpertisesResponse[];
  services: IService[];
  province: IGetIranProvinceResponse[];
}

type IDay = {
  id: number;
  name: string;
};

type IService = {
  id: number;
  name: string;
};

type ICenterType = {
  id: number;
  name: string;
  status: boolean;
};
