import { IGetExpertisesResponse } from "@/services/static/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/services/static/models/IGetIranProvincesResponse";

export type IStoreData = {
  provinces: IGetIranProvinceResponse[] | null;
  expertises: IGetExpertisesResponse[] | null;
};
