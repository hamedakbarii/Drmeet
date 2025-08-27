import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { IStoreData } from "./IStoreData";
import { IAppSetting } from "./IAppSetting";

export interface IAppLocalStorageStoreState {
  userInfo: IGetUserDetailResponse | null;
  appSetting: IAppSetting | null;
  data: IStoreData;
}
