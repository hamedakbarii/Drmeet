import { DoctorServiceType } from "@/constants/enums";

export interface IGetDoctorTariffsByIdResponse {
  id: number;
  doctorId: number;
  centerId: number;
  serviceId: number;
  serviceName: string;
  price: number;
  status: boolean;
  percentagePayment: number;
  doctorServiceType: DoctorServiceType;
}
