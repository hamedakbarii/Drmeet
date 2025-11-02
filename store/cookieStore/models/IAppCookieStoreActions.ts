import { CenterTypes } from "@/constants/enums/centerTypes";
import { User } from "@/constants/enums/user";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";

export type IAppCookieStoreActions = {
  dispatchToken: (token: IAuthResponse["token"] | null) => void;
  dispatchWorkPlace: (
    workPlace: {
      userType: User | null;
      centerId: number | null;
      centerType: CenterTypes | null;
      departmentId: number | null;
    } | null
  ) => void;
};
