import { ConsultationType } from "@/constants/enums/consulationType";

export interface IEditDoctorConsultationBody {
  id: number;
  centerId: number;
  doctorId: number;
  servicesAvailableId: number;
  price: number;
  percentagePayment: number;
  consultationType: ConsultationType;
}
