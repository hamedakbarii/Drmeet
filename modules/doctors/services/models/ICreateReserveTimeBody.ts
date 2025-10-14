export interface ICreateReserveTimeBody {
  doctorShiftId: number;
  doctorTimeId: number;
  patientId: number;
  centerId: number;
  date: string;
  description?: string;
}
