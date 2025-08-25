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

interface ICenter {
  id: string;
  name: string;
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
    };
