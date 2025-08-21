import { User } from "@/constants/enums/user";
import { Gender } from "@/constants/types";

export type IPatientPersonalInfo = {
  id: string;
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobile: string;
  fatherName: string | null;
  birthDate: string | null;
  userName: string;
  email: string | null;
};

interface IUser {
  id: string;
  userName: string;
  password: string;
  salt: string;
  userType: number;
}

export interface IDoctorPersonalInfo {
  id: string;
  picture: string | null;
  remoteDoctorId: number;
  userId: string;
  bio: string | null;
  description: string | null;
  provinceId: string | null;
  cityId: string | null;
  region: string | null;
  over15YearsOfExperience: string | null;
  centerId: string | null;
  numberMedicalSystem: string | null;
  showInOnlineReserveTime: boolean;
  overFifteenYearsExperience: boolean;
  gender: Gender;
  expertiseId: string | null;
  expertiseName: string | null;
  webSite: string | null;
  phoneNumber: string;
  firstName: string | null;
  lastName: string | null;
  nationalCode: string;
  mobile: string;
  fatherName: string | null;
  birthDate: string | null;
  email: string | null;
  user: IUser;
  status: boolean;
  inPerson: boolean;
  isVideoConsultation: boolean;
  isPhoneConsultation: boolean;
  socialMediaAccount: ISocialMediaAccount[];
}

type ICenter = {
  id: string;
  name: string;
};

type ISocialMediaAccount = {
  platform: number;
  usernameOrUrl: string;
};

type PersonalInfoByUserType<T extends User> = T extends User.Patient
  ? IPatientPersonalInfo
  : T extends User.Doctor
  ? IDoctorPersonalInfo
  : any;

export interface IGetUserDetailResponse<T extends User = User> {
  userType: T;
  user: {
    personalInfo: PersonalInfoByUserType<T>;
    centers: ICenter[];
  };
}
