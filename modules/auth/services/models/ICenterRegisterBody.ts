export interface ICenterRegisterBody {
  name: string;
  centerTypeId: string;
  centerId?: string;
  cityId: string;
  provinceId: string;
  region?: string;
  bio?: string;
  dateOfEstablishment?: string;
  adminName?: string;
  password?: string;
  phoneNumber?: string;
  phone?: string;
  faxNumber?: string;
  email?: string;
  webSite?: string;
  address?: string;
  licensesId?: string;
  description?: string;
  picture?: string;
  pictureType?: string;
  centerDepartment?: string[];
  servicesAvailableId?: string[];
  contractedBasicInsurancesId?: string[];
  contractedSupplementalInsurancesId?: string[];
}
