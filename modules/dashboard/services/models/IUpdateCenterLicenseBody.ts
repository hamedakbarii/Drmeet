export interface IUpdateCenterLicenseBody {
  centerId: number;
  licensesId: number[];
  startDate: string;
  expiredDate: string;
}
