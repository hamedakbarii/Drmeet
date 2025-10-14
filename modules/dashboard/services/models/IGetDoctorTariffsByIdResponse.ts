export interface IGetDoctorTariffsByIdResponse {
  id: number;
  doctorId: number;
  serviceId: number;
  price: number;
  status: boolean;
  percentagePayment: number;
}
