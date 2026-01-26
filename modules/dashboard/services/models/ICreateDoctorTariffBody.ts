import { DoctorServiceType } from "@/constants/enums";

export interface ICreateDoctorTariffBody {
  centerId?: number;
  doctorId: number;
  servicesAvailableId: number;
  price: number;
  percentagePayment: number;
  doctorServiceType: DoctorServiceType;
}
