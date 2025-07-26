import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";

export type IStoreData = {
  centers: IGetCenterResponse["list"] | null;
  provinces: IGetIranProvinceResponse[] | null;
  expertises: IGetExpertisesResponse[] | null;
};
