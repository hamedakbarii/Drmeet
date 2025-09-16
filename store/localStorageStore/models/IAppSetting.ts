import { IFileUploadSetting } from "@/common/services/models/IGetAppSettingsResponse";
import { FileUploadType } from "@/constants/enums/fileUploadType";

export interface IAppSetting {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: {
    [key in FileUploadType]: IFileUploadSetting;
  };
}
