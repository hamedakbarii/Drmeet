import { PictureTypes } from "@/constants/enums/pictureTypes";

export interface IGetCenterByIdResponse {
  center: ICenter;
  centerDepartment: ICenterDepartment[] | null;
  contractedBasicInsurances: IContractedBasicInsurances[] | null;
  contractedSupplementalInsurances: IContractedSupplementalInsurances[] | null;
  picture: IPicture[];
  servicesAvailable: IServicesAvailable[] | null;
}

type ICenter = {
  id: string;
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
  id: string;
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
  centerId: string;
};

type IContractedBasicInsurances = {
  id: string;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
};

type IContractedSupplementalInsurances = {
  id: string;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
};
