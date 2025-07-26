import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";
import { IGetPatientDetailResponse } from "@/modules/dashboard/services/models/IGetPatientDetailResponse";

export type IAppLocalStorageStoreActions = {
  dispatchCenters: (centers: IGetCenterResponse["list"] | null) => void;
  dispatchProvinces: (provinces: IGetIranProvinceResponse[] | null) => void;
  dispatchExpertises: (expertises: IGetExpertisesResponse[] | null) => void;
  dispatchUser: (user: IGetPatientDetailResponse | null) => void;
};
