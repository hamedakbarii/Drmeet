import { DoctorServiceType } from "@/constants/enums";

export interface IGetDoctorTariffsByIdResponse {
  id: number;
  doctorId: number;
  centerId: number;
  serviceName: string;
  price: number;
  percentagePayment: number;
  doctorServiceType: DoctorServiceType;
}
