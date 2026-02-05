export interface IEditCenterGeneralInfoBody {
  centerId: number;
  name: string;
  faxNumber?: string;
  email?: string;
  webSite?: string;
  address?: string;
  phone?: string[];
  adminDisplayName?: string;
  phoneNumber?: string;
  picture?: string;
  pictureExtension?: string;
  secureKey?: string;
  appointmentType?: number;
  description?: string;
  bio?: string;
  dateOfEstablishment?: string;
}
