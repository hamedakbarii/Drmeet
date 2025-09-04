export interface IEditDoctorTariffBody {
  id: string;
  doctorId: string;
  servicesAvailableId: string;
  percentagePayment: number;
  price: number;
}
