import { IGender } from "@/constants/enums/gender";
import { Gender, IPagination } from "@/constants/types";

export interface IGetCenterDoctorsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string;
  mobile: string;
  bio: string | null;
  gender: IGender;
  expertiseName: string;
  status: boolean;
  departments: IDepartment[];
};

type IDepartment = {
  id: number;
  name: string;
  status: boolean;
};
