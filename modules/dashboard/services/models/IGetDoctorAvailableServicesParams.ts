export interface IGetDoctorAvailableServicesParams {
  Status?: boolean;
  Title?: string;
  DoctorId: number;
  CenterId?: number;
  PageNumber?: number;
  PageSize?: number;
}
