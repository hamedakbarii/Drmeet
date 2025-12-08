import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { IStoreData } from "./IStoreData";
import { IAppSetting } from "./IAppSetting";
import { IGetCenterSettingsResponse } from "@/modules/dashboard/services/models/IGetCenterSettingsResponse";

export interface IAppLocalStorageStoreState {
  userInfo: IGetUserDetailResponse | null;
  appSetting: IAppSetting | null;
  centerSettings: IGetCenterSettingsResponse | null;
  data: IStoreData;
}
