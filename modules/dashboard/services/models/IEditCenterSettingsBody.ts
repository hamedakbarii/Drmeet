import { IGetCenterSettingsResponse } from "./IGetCenterSettingsResponse";

export interface IEditCenterSettingsBody extends IGetCenterSettingsResponse {
  centerId: number;
  defaultDoctorFullName?: string;
  defaultDoctorId?: number;
}
