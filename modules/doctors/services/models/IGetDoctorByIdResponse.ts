import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorByIdResponse {
  id: string;
  picture?: string;
  fullName: string;
  email?: string;
  webSite: string;
  phoneNumber: string;
  mobile: string;
  bio?: string;
  gender: IGender;
  expertiseName: string;
  experienceYears?: number;
  commentsSubmittedCount?:number
  address?:string,
  medicalSystemCode?:string
  degree?:string
  visitCount?:number
  // TODO: Change the type of availableServices
  availableServices?:string[]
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
