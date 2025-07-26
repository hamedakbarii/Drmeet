import { IGetPatientDetailResponse } from "@/modules/dashboard/services/models/IGetPatientDetailResponse";
import { IStoreData } from "./IStoreData";

export interface IAppLocalStorageStoreState {
  user: IGetPatientDetailResponse | null;
  data: IStoreData;
}
