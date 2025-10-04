export interface IGetCenterByIdResponse {
  id: string;
  name: string;
  type: string | null;
  centerId: string | null;
  cityId: string;
  cityName: string;
  provinceId: string;
  provinceName: string;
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
  licenses: ILicense | null;
  description: string | null;
  mainPicture: string | null;
  picture: IPicture[] | null;
  servicesAvailable: IServicesAvailable[];
  contractedBasicInsurances: IContractedBasicInsurances[] | null;
  contractedSupplementalInsurances: IContractedSupplementalInsurances[] | null;
  centerDepartment: ICenterDepartment[] | null;
  location: ILocation;
}

type ILicense = {};

type IPicture = {
  picture: string;
  pictureType: string;
};

type IServicesAvailable = {
  id: string;
  name: string;
  status: boolean;
  order: number;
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
