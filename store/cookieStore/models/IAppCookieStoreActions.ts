import { User } from "@/constants/enums/user";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export type IAppCookieStoreActions = {
  dispatchToken: (token: IAuthResponse["token"] | null) => void;
  dispatchUserType: (userType: User | null) => void;
};
