"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  createMedicalFile,
  getGalleryImageTypes,
} from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { AddMedicalFileSchema } from "@/constants/schemas";
import { FileUploadType } from "@/constants/enums";
import { User } from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetGalleryImageTypesResponse } from "@/modules/dashboard/services/models/IGetGalleryImageTypesResponse";

interface AddMedicalFileProps {
  onClose: () => void;
}

// تعریف تایپ برای فایل
interface IFileItem {
  preview: string;
  base64: string;
  path: string;
  name: string;
  size: number;
  type: string;
}

const AddMedicalFile = ({ onClose }: AddMedicalFileProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<z.infer<typeof AddMedicalFileSchema>>({
    defaultValues: {
      galleyImageType: 0,
      files: [], // تغییر از file به files و مقدار پیش‌فرض آرایه خالی
    },
    resolver: zodResolver(AddMedicalFileSchema),
  });

  const {
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();

  const [imageTypeOptions, setImageTypeOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  // تماشای تغییرات فایل‌ها
  const files = watch("files");

  const handleClose = () => {
    onClose();
  };

  const { isPending: isImageTypesLoading, onSubmit: loadImageTypes } =
    useAbortableCall<IGetGalleryImageTypesResponse[] | null>(
      async ({ signal }) =>
        await getGalleryImageTypes({
          signal,
        }),
      (data) => {
        if (!data) return null;

        const options = data.map((item) => ({
          label: item.title,
          value: item.id,
        }));
        setImageTypeOptions(options);
      },
    );

  // تابع حذف فایل
  const handleRemoveFile = (indexToRemove: number) => {
    const newFiles = files.filter((_, index) => index !== indexToRemove);
    setValue("files", newFiles, { shouldValidate: true });
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddMedicalFileSchema>) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)",
        );
        return null;
      }

      // آپلود تمام فایل‌ها به صورت همزمان
      const uploadPromises = values.files.map(async (file) => {
        const extension =
          `.${file.path.split(".").pop()?.toLocaleLowerCase()}` || ".png";
        return createMedicalFile({
          base64: file.base64,
          extension: extension,
          galleyImageTypeId: values.galleyImageType,
        });
      });

      const results = await Promise.all(uploadPromises);

      // بررسی نتایج آپلود
      const successfulUploads = results.filter((res) => res !== null);
      const failedCount = results.length - successfulUploads.length;

      if (successfulUploads.length === 0) {
        toast.error("آپلود فایل‌ها با خطا مواجه شد");
        return null;
      }

      const message = `${successfulUploads.length} فایل با موفقیت آپلود شد${failedCount > 0 ? ` و ${failedCount} فایل ناموفق` : ""}`;
      return message;
    },
    async (message) => {
      toast.success(message);
      await getMedicalFiles();
      handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_ADD_MEDICAL_FILE", error),
  );

  useEffect(() => {
    loadImageTypes();
  }, []);

  return (
    <DialogUI open title="افزودن سند" onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 h-full">
        <div className="space-y-1">
          <Controller
            control={control}
            name="galleyImageType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                loading={isImageTypesLoading}
                disabled={isPending}
                label="نوع تصویر"
                selectOption={imageTypeOptions}
                value={
                  imageTypeOptions.find((o) => o.value === field.value) || null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="galleyImageType"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-1">
          <Controller
            control={control}
            name="files"
            render={({ field }) => (
              <FileUploadUI
                disabled={isPending}
                fileUploadType={FileUploadType.Documents}
                multiple={true}
                value={field.value || []}
                onChange={field.onChange}
                inputLabel='میتونی فایل‌های مورد نظر را اینجا بندازی یا روی "انتخاب فایل" کلیک کنی'
                className="border border-black mx-auto"
                fileWrapperClassName={cn("w-fit")}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="files"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        {/* نمایش لیست فایل‌های انتخاب شده */}
        {files.length > 0 && (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            <p className="font-medium text-gray-700">
              فایل‌های انتخاب شده ({files.length}):
            </p>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-xl">
                      {file.type?.startsWith("image/") ? "🖼️" : "📄"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="text-red-500 hover:text-red-700 p-1"
                    disabled={isPending}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white flex items-center justify-center gap-2 py-2">
          <ButtonUI
            type="submit"
            loading={isPending}
            color="primary"
            className="!text-base !px-7 !py-1"
            disabled={files.length === 0}
          >
            ثبت {files.length > 0 ? `(${files.length} فایل)` : ""}
          </ButtonUI>
          <ButtonUI
            type="button"
            disabled={isPending}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};

export default AddMedicalFile;
