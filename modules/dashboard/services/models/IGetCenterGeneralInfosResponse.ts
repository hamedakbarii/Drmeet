import { User } from "@/constants/enums/user";

export interface IGetCenterGeneralInfosResponse {
  userRoles: User[];
  user: {
    id: number;
    name: string;
    type: string | null;
    centerId: number | null;
    cityId: number;
    cityName: string;
    provinceName: string;
    provinceId: number;
    region: string;
    bio: string | null;
    dateOfEstablishment: string | null;
    adminName: string;
    adminDisplayName: string | null;
    phoneNumber: string | null;
    phone: string | null;
    faxNumber: null;
    email: string | null;
    webSite: string | null;
    address: string | null;
    licenses: string | null;
    description: string | null;
    location: ILoaction;
    mainPicture: string | null;
    centersInfo: ICenterInfo[];
  };
}

type ILoaction = {
  latitude: number;
  longitude: number;
};

type ICenterInfo = {
  id: number;
  name: string;
  departmantInfo: IDepartmentInfo[];
};

type IDepartmentInfo = {
  id: number;
  name: string;
};
