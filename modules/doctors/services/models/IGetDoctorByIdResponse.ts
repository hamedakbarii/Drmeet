import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorByIdResponse {
  id: string;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string;
  mobile: string;
  bio: string | null;
  gender: IGender | null;
  expertiseName: string | null;
  centers: ICenter[];
}

type ICenter = {
  centerId: string;
  name: string;
  departments: {
    id: number;
    name: string;
  }[];
};
