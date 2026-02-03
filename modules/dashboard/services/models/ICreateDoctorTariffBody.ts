import { DoctorServiceType } from "@/constants/enums";

export interface ICreateDoctorTariffBody {
  centerId?: number;
  doctorId: number;
  price: number;
  percentagePayment: number;
  doctorServiceType: DoctorServiceType;
}
