import { CenterOwnershipTypes, User } from "@/constants/enums";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export type IAppCookieStoreActions = {
  dispatchToken: (token: IAuthResponse["token"] | null) => void;
  dispatchWorkPlace: (
    workPlace: {
      userType: User | null;
      centerId: number | null;
      centerType: CenterOwnershipTypes | null;
    } | null
  ) => void;
};
