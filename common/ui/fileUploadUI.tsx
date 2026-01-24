"use client";

import { useCallback, useEffect } from "react";
import { FileRejection, FileWithPath, useDropzone } from "react-dropzone";
import Image from "next/image";
import toast from "react-hot-toast";

import fileHelper from "@/lib/fileHelper";
import { cn } from "@/lib/cn";
import { fileUploadValidator } from "@/lib/fileUploadValidator";

import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";

import { ICONS } from "@/constants/icons";
import { ICustomFile } from "@/constants/types";
import { FileUploadType } from "@/constants/enums";

interface FileUploadUIProps {
  value: ICustomFile | string | null;
  onChange: (image: ICustomFile | null) => void;
  inputLabel?: string;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  fileUploadType: FileUploadType;
  imageClassName?: string;
  fileWrapperClassName?: string;
  showFileName?: boolean;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const FileUploadUI = ({
  value,
  onChange,
  className,
  fullWidth,
  disabled,
  fileUploadType,
  imageClassName,
  fileWrapperClassName,
  showFileName = true,
  inputLabel = 'میتونی عکس را مورد نظر را اینجا بندازی یا روی "انتخاب فایل" کلیک کنی',
}: FileUploadUIProps) => {
  const isValueFile = typeof value !== "string";
  const fileUploadSetting = useAppLocalStorageStore((s) => s.appSetting)
    ?.fileUploadSetting[fileUploadType];

  if (!fileUploadSetting) return null;

  const onDrop = useCallback(
    async (acceptedFiles: FileWithPath[], rejectedFiles: FileRejection[]) => {
      if (acceptedFiles?.length) {
        const acceptedFile = acceptedFiles[0];

        const base64 = ((await fileHelper().toBase64(acceptedFile)) as string)
          .replace("data:image/jpeg;base64,", "")
          .replace("data:image/png;base64,", "")
          .replace("data:application/pdf;base64,", "");

        const result = Object.assign(acceptedFile, {
          preview: URL.createObjectURL(acceptedFile),
          base64,
        });

        return onChange(result);
      }
    },
    []
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/*": fileUploadSetting.validExtensions.map((ext) => `.${ext}`) || [
        ".jpg",
      ],
      "application/pdf": [".pdf"],
    },
    maxSize: fileUploadSetting.maximumSize,
    validator: (file) => {
      const { isValid, errorMessage } = fileUploadValidator(
        fileUploadSetting,
        file
      );
      if (isValid) return null;

      toast.error(errorMessage);
      return {
        code: "file-invalid",
        message: errorMessage,
      };
    },
    onDrop,
  });

  useEffect(() => {
    if (!value) return;

    return () => {
      if (isValueFile) return URL.revokeObjectURL(value.preview || "");
    };
  }, [value]);

  const removeFile = () => {
    onChange(null);
  };

  const isPdf = isValueFile && value?.type === "application/pdf";
  const url = !isValueFile ? BASE_URL + value : null;

  return (
    <div className="flex justify-center items-center w-full min-h-fit h-full">
      {value ? (
        <div
          className={cn(
            "relative w-full h-full",
            fileWrapperClassName,
            fullWidth && "w-full"
          )}
        >
          {isPdf ? (
            <iframe
              src={value.preview}
              title={value.name}
              className={cn("w-full h-full rounded-md", imageClassName)}
            />
          ) : (
            <div
              className={cn(
                "relative w-36 h-36 rounded-full border-2 border-dashed border-gray-500 shadow-lg overflow-hidden",
                imageClassName
              )}
            >
              {disabled && (
                <div className="w-full h-full absolute inset-0 bg-gray-200/80 z-10" />
              )}
              {isValueFile ? (
                <Image
                  src={value.preview}
                  alt={value.name}
                  fill
                  onLoad={() => URL.revokeObjectURL(value.preview)}
                  className="object-fill"
                />
              ) : url ? (
                <Image
                  src={url}
                  alt="image"
                  fill
                  className="object-fill"
                  unoptimized
                />
              ) : null}
            </div>
          )}
          <button
            disabled={disabled}
            type="button"
            className="w-7 h-7 cursor-pointer disabled:bg-gray-300 disabled:text-[#a8afbb] disabled:hover:text-[#a8afbb] border border-gray-400 text-gray-400 bg-primary-400 rounded-full flex justify-center items-center absolute -top-2 right-0 z-10 bg-white hover:bg-rose-500 hover:text-white transition-colors"
            onClick={removeFile}
          >
            <ICONS.Close className="w-5 h-5" />
          </button>
          {showFileName && (
            <p className="mt-2 text-neutral-500 text-[12px] font-medium text-center">
              {isValueFile ? value.name : ""}
            </p>
          )}
        </div>
      ) : (
        <div
          {...getRootProps({
            className: cn(
              "p-6 text-center w-full min-h-[370px] flex items-center justify-center border-2 border-dashed border-gray-400 text-gray-400 rounded-md",
              !disabled &&
                "cursor-pointer hover:text-blue-500 hover:border-blue-500 transition-colors duration-200",
              className
            ),
          })}
        >
          <input {...getInputProps()} disabled={disabled} />
          {isDragActive ? <p>عکس را اینجا بنداز</p> : <p>{inputLabel}</p>}
        </div>
      )}
    </div>
  );
};
