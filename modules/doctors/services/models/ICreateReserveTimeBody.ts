export interface ICreateReserveTimeBody {
  doctorShiftId: number;
  doctorTimeId: number;
  doctorId: number;
  patientId: number;
  centerId: number;
  serviceId: number;
  bankId: number;
  date: string;
  description?: string;
  redirectUrl: string;
}
