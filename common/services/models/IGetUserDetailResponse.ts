import { User } from "@/constants/enums/user";
import { Gender } from "@/constants/types";

export interface IGetUserDetailResponse {
  userType: User;
  user: {
    personalInfo: IPersonalInfo[User];
    centers: ICenter[];
  };
}

type IPersonalInfo = {
  [User.None]: any;
  [User.Patient]: IPatientPersonalInfo;
  [User.Doctor]: IDoctorPersonalInfo;
};

export type IPatientPersonalInfo = {
  id: string;
  fullName: string;
  picture?: string;
  bloodGroup?: string;
  birthPlace?: string;
  education?: string;
  job?: string;
  maritalStatus?: string;
  height?: number;
  weight?: number;
  countChild?: number;
  homeAddress?: string;
  insuranceName?: string;
  insuranceFundsName?: string;
  supplementInsuranceName?: string;
  reasonForReference?: string;
  smsPhone: string;
  homePhone?: string;
  areaName?: string;
  cityName?: string;
  gender?: string;
  nationalCode: string;
  birthDate?: string;
  fatherName?: string;
  awarenessMethod?: string;
};

export type IDoctorPersonalInfo = {
  id: string;
  fullName: string;
  picture?: string;
  remoteDoctorId: number;
  nationalCode: string;
  birthDate?: string;
  email?: string;
  webSite?: string;
  phoneNumber: string;
  mobile: string;
  userName: string;
  fatherName?: string;
  bio?: string;
  description?: string;
  provinceId?: string;
  cityId?: string;
  region?: string;
  over15YearsOfExperience?: string;
  centerId?: string;
  numberMedicalSystem?: string;
  showInOnlineReserveTime: false;
  overFifteenYearsExperience: false;
  gender?: Gender;
  expertiseName?: string;
};

type ICenter = {
  id: string;
  name: string;
};
