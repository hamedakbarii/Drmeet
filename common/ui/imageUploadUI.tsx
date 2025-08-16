"use client";

import { useCallback, useEffect } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import Image from "next/image";
import toast from "react-hot-toast";

import fileHelper from "@/lib/fileHelper";
import { cn } from "@/lib/cn";

import { ICONS } from "@/constants/icons";
import { ICustomFile } from "@/constants/types";

interface ImageUploadUIProps {
  value: ICustomFile | string | null;
  onChange: (image: ICustomFile | null) => void;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  imageClassName?: string;
}

export const ImageUploadUI = ({
  value,
  onChange,
  className,
  fullWidth,
  disabled,
  imageClassName,
}: ImageUploadUIProps) => {
  const isValueFile = typeof value !== "string";

  const onDrop = useCallback(
    async (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles.length) {
        switch (rejectedFiles[0].errors[0].code) {
          case "file-invalid-type":
            return toast.error("فرمت عکس باید .jpg , .jpeg, .png باشد");
          case "file-too-large":
            return toast.error(
              `حجم فایل باید کمتر از ${(512).toLocaleString(
                "fa-IR"
              )} کیلوبایت باشد`
            );
        }
      }
      if (acceptedFiles?.length) {
        const acceptedFile = acceptedFiles[0];
        const base64 = ((await fileHelper().toBase64(acceptedFile)) as string)
          .replace("data:image/jpeg;base64,", "")
          .replace("data:image/png;base64,", "");

        return onChange(
          Object.assign(acceptedFile, {
            preview: URL.createObjectURL(acceptedFile),
            base64,
          })
        );
      }
    },
    []
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/*": [".png", ".jpeg", ".jpg"],
    },
    maxSize: 512 * 1000,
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

  return (
    <div className="flex justify-center items-center w-full min-h-fit">
      {value ? (
        <div className={cn("relative", fullWidth && "w-full")}>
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
                onLoad={() => {
                  URL.revokeObjectURL(value.preview);
                }}
                className="object-fill"
              />
            ) : (
              <Image
                src={"data:image/png;base64," + value}
                alt={"BlogPicture"}
                fill
                className="object-fill"
              />
            )}
          </div>
          <button
            disabled={disabled}
            type="button"
            className="w-7 h-7 cursor-pointer disabled:bg-gray-300 disabled:text-[#a8afbb] disabled:hover:text-[#a8afbb] border border-gray-400 text-gray-400 bg-secondary-400 rounded-full flex justify-center items-center absolute -top-2 right-0 z-10 bg-white hover:bg-rose-500 hover:text-white transition-colors"
            onClick={removeFile}
          >
            <ICONS.Close className="w-5 h-5" />
          </button>
          <p className="mt-2 text-neutral-500 text-[12px] font-medium text-center">
            {isValueFile ? value.name : ""}
          </p>
        </div>
      ) : (
        <div
          {...getRootProps({
            className: cn(
              "p-6 text-center w-full cursor-pointer min-h-[370px] flex items-center justify-center border-2 border-dashed border-gray-400 text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors duration-200 rounded-md",
              className
            ),
          })}
        >
          <input {...getInputProps()} disabled={disabled} />
          {isDragActive ? (
            <p>عکس را اینجا بنداز</p>
          ) : (
            <p>
              میتونی عکس را مورد نظر را اینجا بندازی یا روی "انتخاب فایل" کلیک
              کنی
            </p>
          )}
        </div>
      )}
    </div>
  );
};
