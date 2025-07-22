import { ILoginResponse } from "@/modules/auth/services/models/ILoginResponse";
import { IStoreData } from "./IStoreData";

export interface IAppStoreState {
  user: ILoginResponse | null;
  data: IStoreData;
}
