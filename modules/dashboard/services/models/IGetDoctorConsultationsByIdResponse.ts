import { ConsultationType } from "@/constants/enums";

export interface IGetDoctorConsultationsByIdResponse {
  id: number;
  doctorId: number;
  doctorName: string;
  consultationType: ConsultationType;
  percentagePayment: number;
  price: number;
  servicesAvailableId: number;
}
