export interface GetDoctorParams {
  doctorName?: string;
  CustomId?: number;
  Id?: number;
}

export interface GetDoctorResponse {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  medicalSystemCode: string;
  expertiseId: number;
  persentOfCooperation: number;
  doctorColor: string;
  expertise: string;
  gender: number;
  nationalCode: string;
  birthDate?: string;
  email: string;
  webSite: string;
  phoneNumber: string;
  mobile: string;
  userName: string;
  fatherName?: string;
  salamatUsername?: string;
  salamatPassword?: string;
  taminServiceDeliveryUsername?: string;
  taminServiceDeliveryPassword?: string;
  isDelete: boolean;
  accountingObjectId: number;
  customId?: number;
  picture?: string;
  comment?: string;
  automationUsername?: string;
  automationPassword?: string;
  automationEmployeeJobId?: number;
  bio?: string;
  specializedModules: ISpecializedModules;
  showInOnlineReserveTime: boolean;
  durationOfVisit: number;
  signature?: string;
  overFifteenYearsExperience: boolean;
  queueStartPointNumber: number;
  municipalityDoctorCode?: number;
  defaultRoomId?: number;
}

interface ISpecializedModules {
  [key: string]: string;
}

export type FakeApiCallResponse = {
  message: string | null;
  errors: string | null;
};
