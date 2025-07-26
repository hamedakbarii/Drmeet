export interface IGetPatientDetailResponse {
  personalInfo: {
    fullName: string;
    picture: string;
    bloodGroup: string;
    birthPlace: string;
    education: string;
    job: string;
    maritalStatus: string;
    height?: number;
    weight?: number;
    countChild?: number;
    homeAddress: string;
    insuranceName: string;
    insuranceFundsName: string;
    supplementInsuranceName: string;
    reasonForReference: string;
    smsPhone: string;
    homePhone?: string;
    areaName: string;
    cityName: string;
    gender: string;
    nationalCode: string;
    birthDate: string;
    fatherName: string;
    awarenessMethod: string;
  };
  centers: {
    id: string;
    name: string;
  }[];
}
