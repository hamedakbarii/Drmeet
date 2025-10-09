export interface IEditDoctorTariffBody {
  id: string;
  centerId?: string;
  doctorId: string;
  servicesAvailableId: string;
  percentagePayment: number;
  price: number;
}
