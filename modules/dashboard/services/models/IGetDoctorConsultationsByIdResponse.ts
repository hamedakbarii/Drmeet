import { ConsultationType } from "@/constants/enums/consulationType";

export interface IGetDoctorConsultationsByIdResponse {
  id: number;
  doctorId: number;
  doctorName: string;
  consultationType: ConsultationType;
  percentagePayment: number;
  price: number;
  servicesAvailableId: number;
}
