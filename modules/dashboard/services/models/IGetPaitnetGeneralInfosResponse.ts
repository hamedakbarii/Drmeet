import { User } from "@/constants/enums/user";

export interface IGetPaitnetGeneralInfosResponse {
  userRoles: User[];
  user: {
    personalInfo: IPersonalInfo;
    centers: ICenter[];
  };
}

interface IPersonalInfo {
  id: number;
  lastName: string;
  nationalCode: string;
  firstName: string;
  mobile: string | null;
  fatherName: string | null;
  birthDay: string | null;
  userName: string;
  email: string | null;
  picture: string | null;
}

interface ICenter {
  id: number;
  name: string;
  departments: IDepartment[];
}

interface IDepartment {
  id: number;
  name: string;
}
