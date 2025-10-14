export interface IEditDoctorTariffBody {
  id: number;
  centerId?: number;
  doctorId: number;
  servicesAvailableId: number;
  percentagePayment: number;
  price: number;
}
