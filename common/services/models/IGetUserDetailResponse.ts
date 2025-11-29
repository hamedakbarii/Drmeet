import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";
import { User } from "@/constants/enums/user";

export type IPersonalInfo = {
  customId: number;
  fullName: string;
  email: string | null;
  mobileNumber: string | null;
  userName: string;
  picture: string | null;
};

interface ICenter {
  id: number;
  name: string;
  type: CenterOwnershipTypes;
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
