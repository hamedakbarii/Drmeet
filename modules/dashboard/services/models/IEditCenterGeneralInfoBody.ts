export interface IEditCenterGeneralInfoBody {
  centerId: number;
  name: string;
  faxNumber?: string;
  email?: string;
  webSite?: string;
  address?: string;
  phone?: string[];
  phoneNumber?: string;
  description?: string;
  bio?: string;
  dateOfEstablishment?: string;
  mainPicture?: string;
}
