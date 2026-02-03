import { ConsultationType } from "@/constants/enums";

export interface IEditConsultationRequestBody {
  id: number;
  description: string;
  patientId: number;
  centerDoctorServicePricingId: number;
  consultationStatus: ConsultationType;
}
