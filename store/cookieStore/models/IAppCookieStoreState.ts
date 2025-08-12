import { User } from "@/constants/enums/user";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export interface IAppCookieStoreState {
  token: IAuthResponse["token"] | null;
  userType: User | null;
}
