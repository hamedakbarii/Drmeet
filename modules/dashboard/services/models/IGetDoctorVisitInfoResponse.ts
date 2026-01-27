import { DoctorServiceType } from "@/constants/enums";

export interface IGetDoctorVisitInfoResponse {
  appointment: IAppointment;
  textConsulation: ITextConsulation | null;
  callConsulation: ICallConsulation | null;
  shifts: IShift[];
  services: IService[];
}

interface IAppointment {
  isAppointmentAvailable: boolean;
  nextAppointment: string | null;
  shiftId: number | null;
  timeId: number | null;
}
interface ITextConsulation {
  isAvailable: boolean;
  price: number;
}
interface ICallConsulation {
  isAvailable: boolean;
  price: number;
}
interface IShift {
  shiftId: number;
  date: string;
}

interface IService {
  id: number | null;
  name: string;
  doctorServiceType: DoctorServiceType;
  price: number | null;
  payAble: number | null;
}
