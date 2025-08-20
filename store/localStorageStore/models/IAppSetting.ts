import { IFileUploadSetting } from "@/common/services/models/IGetAppSettingsResponse";
import { FileUploadSetting } from "@/constants/enums/fileUploadSetting";

export interface IAppSetting {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: {
    [key in FileUploadSetting]: IFileUploadSetting;
  };
}
