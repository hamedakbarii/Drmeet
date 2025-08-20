import { FileUploadSetting } from "@/constants/enums/fileUploadSetting";

export interface IGetAppSettingsResponse {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: IFileUploadSetting[];
}

export type IFileUploadSetting = {
  type: FileUploadSetting;
  maximumSize: number;
  maximumSizeFriendlyName: string;
  validExtensions: string[];
};
