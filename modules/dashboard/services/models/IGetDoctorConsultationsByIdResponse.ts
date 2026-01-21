import { ConsultationType } from "@/constants/enums";

export interface IGetDoctorConsultationsByIdResponse {
  id: number;
  doctorId: number;
  doctorName: string;
  serviceName: string;
  serviceId: number;
  price: number;
  percentagePayment: number;
  consultationType: ConsultationType;
  status: boolean;
}
