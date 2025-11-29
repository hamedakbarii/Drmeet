export interface IGetDoctorVisitInfoResponse {
  appointment: IAppointment;
  textConsulation: ITextConsulation;
  callConsulation: ICallConsulation;
  shifts: IShift[];
  services: IService[];
}

interface IAppointment {
  isAppointmentAvailable: boolean;
  nextAppointment: string;
  shiftId: number;
  timeId: number;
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
  id: number;
  name: string;
  price: number;
}
