import { User } from "@/constants/enums/user";

export type IPatientPersonalInfo = {
  id: string;
  lastName: string;
  nationalCode: string;
  firstName: string;
  mobile: string;
  fatherName: string | null;
  birthDay: string | null;
  userName: string;
  email: string | null;
  picture: string | null;
  centerId: string | null;
};

export type IDoctorPersonalInfo = {
  id: string;
  lastName: string;
  nationalCode: string;
  firstName: string;
  mobile: string;
  fatherName: string | null;
  birthDay: string | null;
  userName: string;
  picture: string | null;
  email: string | null;
};

export type ICenterInfo = {
  id: string;
  name: string;
  type: string | null;
  centerId: string | null;
  cityId: string;
  provinceId: string;
  region: string;
  bio: string | null;
  dateOfEstablishment: string | null;
  adminName: string;
  phoneNumber: string | null;
  phone: string | null;
  faxNumber: string | null;
  email: string | null;
  webSite: string | null;
  address: string | null;
  licenses: string | null;
  description: string | null;
  picture: IPicture[] | null;
  servicesAvailable: string | null;
  contractedBasicInsurances: string | null;
  contractedSupplementalInsurances: string | null;
  centerDepartment: ICenterDepartment[] | null;
};

export type IAdminInfo = {
  id: string;
  name: string;
  type: string | null;
  centerId: string | null;
  cityId: string;
  provinceId: string;
  region: string;
  bio: string | null;
  dateOfEstablishment: string | null;
  adminName: string;
  phoneNumber: string | null;
  phone: string[] | null;
  faxNumber: string | null;
  email: string | null;
  webSite: string | null;
  address: string | null;
  licenses: string | null;
  description: string | null;
  picture: string | null;
  servicesAvailable: string | null;
  contractedBasicInsurances: string | null;
  contractedSupplementalInsurances: string | null;
  centerDepartment: ICenterDepartment[] | null;
};
interface ICenter {
  id: string;
  name: string;
}

type ICenterDepartment = {
  departmentId: number;
  departmentName: string;
  centerId: string;
};

// TODO: Replace this with picture
type IPicture= {
  pictrue:string,
  pictrueType:string
}

export interface IUserInfo<T> {
  personalInfo: T;
  centers: ICenter[];
}

export type IGetUserDetailResponse =
  | {
      userType: User.Patient;
      user: IUserInfo<IPatientPersonalInfo>;
    }
  | {
      userType: User.Doctor;
      user: IUserInfo<IDoctorPersonalInfo>;
    }
  | {
      userType: User.Center;
      user: ICenterInfo;
    }
  | {
      userType: User.Admin;
      user: ICenterInfo;
    };
