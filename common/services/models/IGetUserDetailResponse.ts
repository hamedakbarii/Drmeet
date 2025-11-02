import { CenterTypes } from "@/constants/enums/centerTypes";
import { User } from "@/constants/enums/user";

export type IPersonalInfo = {
  userId: number;
  fullName: string;
  email: string | null;
  mobileNumber: string | null;
  userName: string;
  picture: string | null;
};

interface ICenter {
  id: number;
  name: string;
  type: CenterTypes;
  departmentsInfo: IDepartment[];
}

interface IDepartment {
  id: number;
  name: string;
}

export interface IUserInfoBase {
  personalInfo: IPersonalInfo;
  centersInfo?: ICenter[];
}

export type IGetUserDetailResponse = {
  userRoles: User[];
  user: IUserInfoBase;
};
