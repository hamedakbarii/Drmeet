import { User } from "@/constants/enums/user";
import { IPagination } from "@/constants/types";

export interface IGetCenterAvailableServicesResponse {
  userType: User;
  user: {
    servicesAvailable: {
      list: IList[];
      pagination: IPagination;
    };
  };
}

type IList = {
  id: string;
  name: string;
};
