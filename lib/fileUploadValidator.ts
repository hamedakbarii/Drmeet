import { IFileUploadSetting } from "@/common/services/models/IGetAppSettingsResponse";

const fileUploadValidator: (
  fileUploadSetting: IFileUploadSetting,
  file: File
) =>
  | { isValid: true; errorMessage: null }
  | { isValid: false; errorMessage: string } = (fileUploadSetting, file) => {
  if (!fileUploadSetting.validExtensions.includes(file.type.split("/")[1]))
    return {
      isValid: false,
      errorMessage: `فرمت فایل ${
        file.name
      } غیر مجاز است! فرمت‌های مجاز: ${fileUploadSetting.validExtensions
        .join(", ")
        .trim()}`,
    };
  if (file.size > fileUploadSetting.maximumSize)
    return {
      isValid: false,
      errorMessage: `حجم فایل ${file.name} بیشتر از حد مجاز است. حد مجاز: ${fileUploadSetting.maximumSizeFriendlyName}`,
    };

  return {
    isValid: true,
    errorMessage: null,
  };
};

export { fileUploadValidator };
