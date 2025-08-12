import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { IStoreData } from "./IStoreData";

export interface IAppLocalStorageStoreState {
  user: IGetUserDetailResponse["user"] | null;
  data: IStoreData;
}
