import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorByIdResponse {
  id: string;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string | null;
  mobile: string | null;
  bio: string | null;
  showInOnlineReserveTime: false;
  gender: IGender | null;
  expertiseName: string | null;
  experienceYears: number;
  commentCount: number;
  numberMedicalSystem: string | null;
  monthlyVisitCount: number;
  centers: ICenter[];
  score: {
    count: number;
    average: number;
  };
  address: IAddress;
  appointment: {
    isAppointmentAvailable: boolean;
    nextAvailableAppointment: string;
  };
  availableServices: IAvailableService[];
  onlineVisit: any[];
  degree: string | null;
  telephoneConsultation: {
    isAvailable: boolean;
    price: number;
  };
  textConsultation: {
    isAvailable: boolean;
    price: number;
  };
}

type ICenter = {
  centerId: string;
  name: string;
  departments: {
    id: number;
    name: string;
  }[];
};

type IAddress = {
  addressLine: string;
  city: string;
  province: string;
  latitude: number | null;
  longitude: number | null;
};

type IAvailableService = {
  id: string;
  name: string;
  status: boolean;
  order: number;
};
