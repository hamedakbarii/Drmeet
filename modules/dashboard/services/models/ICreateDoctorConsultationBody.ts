import { ConsultationType } from "@/constants/enums/consulationType";

export interface ICreateDoctorConsultationBody {
  centerId: number;
  doctorId: number;
  servicesAvailableId: number;
  price: number;
  percentagePayment: number;
  consultationType: ConsultationType;
}
