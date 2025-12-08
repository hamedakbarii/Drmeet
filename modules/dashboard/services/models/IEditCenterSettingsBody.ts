import { IGetCenterSettingsResponse } from "./IGetCenterSettingsResponse";

export interface IEditCenterSettingsBody extends IGetCenterSettingsResponse {
  centerId: number;
}
