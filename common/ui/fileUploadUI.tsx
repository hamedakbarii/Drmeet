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

export interface IMultiFileItem {
  preview: string;
  base64: string;
  path: string;
  name: string;
  size: number;
  type: string;
}

interface FileUploadUIProps {
  value: ICustomFile | string | IMultiFileItem[] | null;
  onChange: (image: ICustomFile | IMultiFileItem[] | null) => void;
  inputLabel?: string;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  fileUploadType: FileUploadType;
  imageClassName?: string;
  fileWrapperClassName?: string;
  showFileName?: boolean;
  multiple?: boolean;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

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
  multiple = false,
  inputLabel = 'میتونی عکس را مورد نظر را اینجا بندازی یا روی "انتخاب فایل" کلیک کنی',
}: FileUploadUIProps) => {
  const fileUploadSetting = useAppLocalStorageStore((s) => s.appSetting)
    ?.fileUploadSetting[fileUploadType];

  if (!fileUploadSetting) return null;

  const convertToICustomFile = (
    file: FileWithPath,
    base64: string,
  ): ICustomFile => {
    return Object.assign(file, {
      preview: URL.createObjectURL(file),
      base64: base64,
    }) as ICustomFile;
  };

  const onDrop = useCallback(
    async (acceptedFiles: FileWithPath[], rejectedFiles: FileRejection[]) => {
      if (acceptedFiles?.length) {
        if (multiple) {
          // حالت چند فایلی (همون کد قبلی)
          const processedFiles = await Promise.all(
            acceptedFiles.map(async (file) => {
              let base64 = await fileHelper().toBase64(file);
              base64 = (base64 as string)
                .replace("data:image/jpeg;base64,", "")
                .replace("data:image/png;base64,", "")
                .replace("data:application/pdf;base64,", "");

              return {
                preview: URL.createObjectURL(file),
                base64: base64 as string,
                path: file.path || file.name,
                name: file.name,
                size: file.size,
                type: file.type,
              };
            }),
          );

          const existingFiles = (
            Array.isArray(value) ? value : []
          ) as IMultiFileItem[];
          const updatedFiles = [...existingFiles, ...processedFiles];
          onChange(updatedFiles);
        } else {
          // حالت تک فایلی
          const firstFile = acceptedFiles[0];
          let base64 = await fileHelper().toBase64(firstFile);
          base64 = (base64 as string)
            .replace("data:image/jpeg;base64,", "")
            .replace("data:image/png;base64,", "")
            .replace("data:application/pdf;base64,", "");

          const customFile = convertToICustomFile(firstFile, base64 as string);
          onChange(customFile);
        }
      }

      if (rejectedFiles?.length) {
        rejectedFiles.forEach((rejection) => {
          rejection.errors.forEach((error) => {
            toast.error(error.message);
          });
        });
      }
    },
    [multiple, value, onChange],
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
        file,
      );
      if (isValid) return null;

      toast.error(errorMessage);
      return {
        code: "file-invalid",
        message: errorMessage,
      };
    },
    onDrop,
    multiple,
  });

  const removeFile = () => {
    onChange(null);
  };

  const removeFileFromMultiple = (indexToRemove: number) => {
    if (Array.isArray(value)) {
      const newFiles = value.filter((_, index) => index !== indexToRemove);
      onChange(newFiles.length > 0 ? newFiles : null);
    }
  };

  const removeAllFiles = () => {
    onChange(null);
  };

  if (multiple && Array.isArray(value) && value.length > 0) {
    return (
      <div className="space-y-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            {value.length} فایل انتخاب شده
          </span>
          <button
            type="button"
            onClick={removeAllFiles}
            className="text-red-500 text-sm hover:text-red-700"
            disabled={disabled}
          >
            حذف همه
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto p-2">
          {value.map((file, index) => (
            <div
              key={index}
              className="relative group border border-gray-200 rounded-lg p-2 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="w-full h-24 flex items-center justify-center mb-2">
                {file.type.startsWith("image/") ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={file.preview}
                      alt={file.name}
                      fill
                      className="object-contain rounded"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-4xl">📄</div>
                    <span className="text-xs text-gray-500 mt-1">PDF</span>
                  </div>
                )}
              </div>

              <p
                className="text-xs text-gray-700 truncate text-center"
                title={file.name}
              >
                {file.name}
              </p>

              <p className="text-xs text-gray-400 text-center">
                {(file.size / 1024).toFixed(1)} KB
              </p>

              <button
                type="button"
                onClick={() => removeFileFromMultiple(index)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                disabled={disabled}
              >
                <ICONS.Close className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div
          {...getRootProps({
            className: cn(
              "p-3 text-center w-full border-2 border-dashed border-gray-400 text-gray-400 rounded-md",
              !disabled &&
                "cursor-pointer hover:text-blue-500 hover:border-blue-500 transition-colors",
            ),
          })}
        >
          <input {...getInputProps()} disabled={disabled} />
          <p className="text-sm">➕ افزودن فایل بیشتر</p>
        </div>
      </div>
    );
  }

  const isValueFile = typeof value !== "string" && !Array.isArray(value);
  const isPdf = isValueFile && value?.type === "application/pdf";
  const url =
    !isValueFile && typeof value === "string" ? BASE_URL + value : null;

  if (value && !Array.isArray(value)) {
    return (
      <div
        className={cn(
          "relative w-full h-full",
          fileWrapperClassName,
          fullWidth && "w-full",
        )}
      >
        {isPdf ? (
          <iframe
            src={(value as any).preview}
            title={(value as any).name}
            className={cn("w-full h-full rounded-md", imageClassName)}
          />
        ) : (
          <div
            className={cn(
              "relative w-36 h-36 rounded-full border-2 border-dashed border-gray-500 shadow-lg overflow-hidden",
              imageClassName,
            )}
          >
            {disabled && (
              <div className="w-full h-full absolute inset-0 bg-gray-200/80 z-10" />
            )}
            {isValueFile ? (
              <Image
                src={(value as any).preview}
                alt={(value as any).name}
                fill
                onLoad={() => URL.revokeObjectURL((value as any).preview)}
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
          className="w-7 h-7 cursor-pointer disabled:bg-gray-300 disabled:text-[#a8afbb] border border-gray-400 text-gray-400 bg-primary-400 rounded-full flex justify-center items-center absolute -top-2 right-0 z-10 bg-white hover:bg-rose-500 hover:text-white transition-colors"
          onClick={removeFile}
        >
          <ICONS.Close className="w-5 h-5" />
        </button>
        {showFileName && (
          <p className="mt-2 text-neutral-500 text-[12px] font-medium text-center">
            {(value as any).name || ""}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      {...getRootProps({
        className: cn(
          "p-6 text-center w-full min-h-[370px] flex items-center justify-center border-2 border-dashed border-gray-400 text-gray-400 rounded-md",
          !disabled &&
            "cursor-pointer hover:text-blue-500 hover:border-blue-500 transition-colors duration-200",
          className,
        ),
      })}
    >
      <input {...getInputProps()} disabled={disabled} />
      {isDragActive ? <p>فایل را اینجا بنداز</p> : <p>{inputLabel}</p>}
    </div>
  );
};
