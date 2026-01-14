import { FileUploadType } from "@/constants/enums";

export interface IGetAppSettingsResponse {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: IFileUploadSetting[];
}

export type IFileUploadSetting = {
  type: FileUploadType;
  maximumSize: number;
  maximumSizeFriendlyName: string;
  validExtensions: string[];
};
