import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";
import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { IGetCenterSettingsResponse } from "@/modules/dashboard/services/models/IGetCenterSettingsResponse";
import { AxiosRequestConfig } from "axios";

export type IAppLocalStorageStoreActions = {
  dispatchCenters: (centers: IGetCenterResponse["list"] | null) => void;
  dispatchProvinces: (provinces: IGetIranProvinceResponse[] | null) => void;
  dispatchExpertises: (expertises: IGetExpertisesResponse[] | null) => void;
  dispatchUserInfo: (user: IGetUserDetailResponse | null) => void;
  dispatchCenterSettings: (
    centerSettings: IGetCenterSettingsResponse | null
  ) => void;
  revalidateCenterSettings: (centerId: number) => Promise<void>;
  revalidateAppSettings: (config?: AxiosRequestConfig<any>) => Promise<void>;
};
