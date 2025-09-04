export interface IGetDoctorTariffsByIdResponse {
  id: string;
  doctorId: string;
  serviceId: string;
  price: number;
  status: boolean;
  percentagePayment: number;
}
