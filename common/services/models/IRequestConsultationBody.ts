export interface IRequestConsultationBody {
  patientId: number;
  description: string;
  centerDoctorServicePricingId: number;
  consultationStatus: number;
}
