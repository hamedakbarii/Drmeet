import { IGender } from "@/constants/enums/gender";

export interface IGetDoctorByIdResponse {
  id: number;
  picture: string | null;
  fullName: string;
  email: string | null;
  webSite: string | null;
  phoneNumber: string | null;
  mobile: string | null;
  bio: string | null;
  showInOnlineReserveTime: boolean;
  gender: IGender | null;
  expertiseName: string | null;
  experienceYears: number;
  commentCount: number;
  monthlyVisitCount: number;
  dayVisitTime: number;
  numberMedicalSystem: string | null;
  centers: ICenter[];
  score: IScore | null;
  address: IAddress | null;
  // appointment: IAppointment | null;
  availableServices: IAvailableService[] | null;
  onlineVisit: IOnlineVisit[] | null;
  textConsultation: IConsultation | null;
  telephoneConsultation: IConsultation | null;
  // degree: string | null;
}

interface ICenter {
  centerId: number;
  name: string;
  departments: IDepartment[];
  doctorAppointment: {
    isAppointmentAvailable: boolean;
    nextAvailableAppointment: string | null;
  };
}

interface IDepartment {
  id: number;
  name: string | null;
}

interface IScore {
  count: number;
  average: number;
}

interface IAddress {
  addressLine: string | null;
  city: string | null;
  province: string | null;
  latitude: number | null;
  longitude: number | null;
}

interface IAppointment {
  isAppointmentAvailable: boolean;
  nextAvailableAppointment: string | null;
}

interface IAvailableService {
  id: number;
  name: string;
}

interface IOnlineVisit {
  isOnlineVisitAvailable: boolean;
  price: number;
  serviceName: string | null;
}

interface IConsultation {
  isAvailable: boolean;
  price: number;
}
