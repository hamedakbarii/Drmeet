import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export type IAppCookieStoreActions = {
  dispatchToken: (token: IAuthResponse["token"] | null) => void;
};
