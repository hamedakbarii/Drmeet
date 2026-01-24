import { User } from "@/constants/enums";

export interface IGetPatientGeneralInfosResponse {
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
  supplementInsuranceId: number | null;
  insuranceId: number | null;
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
