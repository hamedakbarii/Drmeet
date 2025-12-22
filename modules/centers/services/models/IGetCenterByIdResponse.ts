import { PictureTypes } from "@/constants/enums/pictureTypes";

export interface IGetCenterByIdResponse {
  center: ICenter;
  centerDepartment: ICenterDepartment[] | null;
  contractedBasicInsurances: IContractedBasicInsurances[] | null;
  contractedSupplementalInsurances: IContractedSupplementalInsurances[] | null;
  picture: IPicture[];
  centerSliders: ICenterSlider[];
  servicesAvailable: IServicesAvailable[] | null;
  centerDoctors: ICenterDoctor[];
}

interface ICenter {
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
}

interface IPicture {
  picture: string;
  pictureType: PictureTypes;
}

interface IServicesAvailable {
  id: number;
  name: string;
  status: boolean;
}

interface ILocation {
  latitude: number;
  longitude: number;
}

interface ICenterDepartment {
  departmentId: number;
  departmentName: string;
  centerId: number;
}

interface IContractedBasicInsurances {
  id: number;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
}

interface IContractedSupplementalInsurances {
  id: number;
  name: string;
  picture: string;
  status: boolean;
  order: number;
  isBaseInsurance: boolean;
}

interface ICenterDoctor {
  id: number;
  fullName: string;
  picture: string | null;
  departmentsInfo: IDepartment[];
}

interface IDepartment {
  id: number;
  name: string;
}

interface ICenterSlider {
  id: number;
  title: string;
  imagePath: string;
  expireDate: string;
}
