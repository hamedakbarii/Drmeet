import { DoctorServiceType } from "@/constants/enums";

export interface IEditDoctorTariffBody {
  id: number;
  centerId?: number;
  doctorId: number;
  percentagePayment: number;
  price: number;
  doctorServiceType: DoctorServiceType;
}
