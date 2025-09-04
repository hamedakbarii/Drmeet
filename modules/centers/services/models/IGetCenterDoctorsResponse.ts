import { Gender } from "@/constants/types";

export interface IGetCenterDoctorsResponse {
  id: string;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string | null;
  mobile: string;
  bio: string | null;
  gender: Gender | null;
  expertiseName: string | null;
  centers: ICenter[];
}

type ICenter = {
  centerId: string;
  name: string | null;
  departments: IDepartment[];
};

type IDepartment = {
  id: number;
  name: string;
};
