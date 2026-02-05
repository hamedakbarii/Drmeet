export interface IEditPatientBody {
  id: number;
  firstName: string;
  lastName: string;
  nationalCode: string;
  mobile?: string;
  insuranceId?: number;
  supplementInsuranceId?: number;
  birthDay?: string;
  email?: string;
  picture?: string;
  pictureExtension?: string;
}
