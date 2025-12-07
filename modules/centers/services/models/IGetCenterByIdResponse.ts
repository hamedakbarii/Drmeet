import { PictureTypes } from "@/constants/enums/pictureTypes";

export interface IGetCenterByIdResponse {
  center: ICenter;
  centerDepartment: ICenterDepartment[] | null;
  contractedBasicInsurances: IContractedBasicInsurances[] | null;
  contractedSupplementalInsurances: IContractedSupplementalInsurances[] | null;
  picture: IPicture[];
  servicesAvailable: IServicesAvailable[] | null;
  centerDoctors: ICenterDoctor[];
}

type ICenter = {
  id: number;
  name: string;
  type: string | null;
  centerId: string | null;
  cityId: string | null;
  cityName: string | null;
  provinceId: string | null;
  provinceName: string | null;
  region: string | null;
  bio: string | null;
  dateOfEstablishment: string | null;
  adminDisplayName: string | null;
  adminName: string | null;
  phoneNumber: string | null;
  phone: string | null;
  faxNumber: string | null;
  email: string | null;
  webSite: string | null;
  address: string | null;
  licenses: string[] | null;
  description: string | null;
  mainPicture: string | null;
  location: ILocation | null;
};

type IPicture = {
  picture: string;
  pictureType: PictureTypes;
};

type IServicesAvailable = {
  id: number;
  name: string;
  status: boolean;
};

type ILocation = {
  latitude: number;
  longitude: number;
};

type ICenterDepartment = {
  departmentId: number;
  departmentName: string;
  centerId: number;
};

type IContractedBasicInsurances = {
  id: number;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
};

type IContractedSupplementalInsurances = {
  id: number;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
};

type ICenterDoctor = {
  id: number;
  fullName: string;
  picture: string | null;
  departmentsInfo: IDepartment[];
};

type IDepartment = {
  id: number;
  name: string;
};
