export interface IEditPatientBody {
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobile: string;
  password?: string;
  confirmPassword?: string;
  insuranceId?: string;
  supplementInsuranceId?: string;
  birthDay?: string;
  email?: string;
  picture?: string;
}
