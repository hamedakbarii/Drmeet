export interface IEditPatientBody {
  id: number;
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobile: string;
  password?: string;
  confirmPassword?: string;
  insuranceId?: number;
  supplementInsuranceId?: number;
  birthDay?: string;
  email?: string;
  picture?: string;
}
