import { User } from "@/constants/enums";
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
  serviceId: any;
  id: number;
  name: string;
};
