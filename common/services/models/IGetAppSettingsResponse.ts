import { FileUploadType } from "@/constants/enums/fileUploadType";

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
