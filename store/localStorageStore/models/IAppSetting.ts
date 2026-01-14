import { IFileUploadSetting } from "@/common/services/models/IGetAppSettingsResponse";
import { FileUploadType } from "@/constants/enums";

export interface IAppSetting {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: {
    [key in FileUploadType]: IFileUploadSetting;
  };
}
