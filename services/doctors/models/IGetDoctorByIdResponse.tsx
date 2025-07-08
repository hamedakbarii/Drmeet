import { IGender } from "@/constants/gender";

export interface IGetDoctorByIdResponse {
  id: string;
  picture?: string;
  remoteDoctorId: number;
  firstName: string;
  lastName: string;
  nationalCode: string;
  birthDate: Date;
  email?: string;
  webSite?: string;
  phoneNumber: string;
  mobile: string;
  userName: string;
  fatherName: string;
  bio?: string;
  showInOnlineReserveTime: boolean;
  overFifteenYearsExperience: boolean;
  gender: IGender;
  expertiseId: string;
  centerIds: string[];
}
