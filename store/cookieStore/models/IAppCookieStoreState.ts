import { User, CenterOwnershipTypes } from "@/constants/enums";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export interface IAppCookieStoreState {
  token: IAuthResponse["token"] | null;
  workPlace: {
    userType: User | null;
    centerId: number | null;
    centerType: CenterOwnershipTypes | null;
  } | null;
}
