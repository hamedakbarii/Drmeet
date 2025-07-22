import { IGetExpertisesResponse } from "@/common/services/models/IGetExpertisesResponse";
import { IGetIranProvinceResponse } from "@/common/services/models/IGetIranProvincesResponse";
import { ILoginResponse } from "@/modules/auth/services/models/ILoginResponse";

export type IAppStoreActions = {
  dispatchProvinces: (provinces: IGetIranProvinceResponse[] | null) => void;
  dispatchExpertises: (expertises: IGetExpertisesResponse[] | null) => void;
  dispatchUser: (user: ILoginResponse | null) => void;
};
