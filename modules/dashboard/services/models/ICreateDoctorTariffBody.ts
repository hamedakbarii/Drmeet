export interface ICreateDoctorTariffBody {
  centerId?: string;
  doctorId: string;
  servicesAvailableId: string;
  price: number;
  percentagePayment: number;
}
