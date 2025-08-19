export interface ICreateReserveTimeBody {
  doctorShiftId: string;
  doctorTimeId: string;
  patientId: string;
  centerId: string;
  description?: string;
}
