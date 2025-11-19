import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";
import { User } from "@/constants/enums/user";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export interface IAppCookieStoreState {
  token: IAuthResponse["token"] | null;
  workPlace: {
    userType: User | null;
    centerId: number | null;
    centerType: CenterOwnershipTypes | null;
  } | null;
}
