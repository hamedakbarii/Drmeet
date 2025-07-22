import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";

export type IStoreData = {
  provinces: IGetIranProvinceResponse[] | null;
  expertises: IGetExpertisesResponse[] | null;
};
