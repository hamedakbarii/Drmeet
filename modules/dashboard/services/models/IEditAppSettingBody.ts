import { FileUploadType } from "@/constants/enums";

export interface IEditAppSettingBody {
  appVersion: string;
  apiVersion: string;
  fileUploadSetting: {
    type: FileUploadType;
    maximumSize: number;
    maximumSizeFriendlyName: string;
    validExtensions: string[];
  }[];
}
