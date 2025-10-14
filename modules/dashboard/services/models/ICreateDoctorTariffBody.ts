export interface ICreateDoctorTariffBody {
  centerId?: number;
  doctorId: number;
  servicesAvailableId: number;
  price: number;
  percentagePayment: number;
}
