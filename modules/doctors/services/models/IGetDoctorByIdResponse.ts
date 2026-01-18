import { CenterOwnershipTypes } from "@/constants/enums";
import { IGender } from "@/constants/enums";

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
  availableServices: IAvailableService[] | null;
  onlineVisit: IOnlineVisit[] | null;
  textConsultation: IConsultation | null;
  telephoneConsultation: IConsultation | null;
  doctorReservedTimes: number[] | null;
  // degree: string | null;
}

interface ICenter {
  id: number;
  name: string;
  centerType: CenterOwnershipTypes;
  departments: IDepartment[];
}

interface IDepartment {
  id: number;
  name: string;
}

interface IScore {
  count: number;
  average: number;
  behaviorScoreAverage: number;
  treatmentQualityScoreAverage: number;
  economicEfficiencyScoreAverage: number;
  recoveryScoreAverage: number;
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

interface IReservedTime {
  shiftId: number;
  timeId: number;
}
