import { User } from "@/constants/enums/user";
import { IPagination } from "@/constants/types";

export interface IGetCenterSupplementInsuranceContractsResponse {
  userType: User;
  user: {
    list: IList[];
    pagination: IPagination;
  };
}

type IList = {
  id:number;
  name: string;
  picture: string | null;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
};
