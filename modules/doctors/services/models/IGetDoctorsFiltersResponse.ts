import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";

export interface IGetDoctorsFiltersResponse {
  days: IDay[];
  expertises: IGetExpertisesResponse[];
  // TODO: Change the type any later
  services: any[];
  province: IGetIranProvinceResponse[];
}

type IDay = {
  id: number;
  name: string;
};
