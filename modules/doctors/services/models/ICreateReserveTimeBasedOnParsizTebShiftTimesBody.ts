export interface ICreateReserveTimeBasedOnParsizTebShiftTimesBody {
  centerDoctorShiftRangeId: number;
  departmentId?: number;
  doctorId: number;
  patientId: number;
  centerId: number;
  requestTimes: string[];
  requestDate: string;
  comment?: string;
}
