export interface ICreateReserveTimeBody {
  doctorShiftId: string;
  doctorTimeId: string;
  patientId: string;
  centerId: string;
  date: string;
  description?: string;
}
