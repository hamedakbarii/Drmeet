export interface ICreateDoctorTariffBody {
  doctorId: string;
  servicesAvailableId: string;
  price: number;
  percentagePayment: number;
}
