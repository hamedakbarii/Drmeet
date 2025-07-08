"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { FileRejection, useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

import { ICONS } from "@/constants/icons";

interface ImageUploadUIProps {
  value: any[];
  onChange: (image: any[]) => void;
  className?: string;
}

export const ImageUploadUI = ({
  value,
  onChange,
  className,
}: ImageUploadUIProps) => {
  const onDrop = useCallback(
    (acceptedFiles: any[], rejectedFiles: FileRejection[]) => {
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

      if (acceptedFiles?.length)
        return onChange([
          ...acceptedFiles.map((file) =>
            Object.assign(file, { preview: URL.createObjectURL(file) })
          ),
        ]);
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
    return () => value.forEach((file) => URL.revokeObjectURL(file.preview));
  }, [value]);

  const removeFile = (name: string) => {
    onChange(value.filter((file) => file.name !== name));
  };

  return (
    <div className="flex justify-center items-center w-full min-h-fit">
      {value.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold text-neutral-600">پیش نمایش</h3>
          <ul className="w-full max-w-sm mt-6">
            {value.map((file, index) => (
              <li key={index} className="relative">
                <div className="relative w-36 h-36 rounded-full border-2 border-dashed border-gray-500 shadow-lg overflow-hidden">
                  <Image
                    src={file.preview}
                    alt={file.name}
                    fill
                    onLoad={() => {
                      URL.revokeObjectURL(file.preview);
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="w-7 h-7 cursor-pointer border border-gray-400 text-gray-400 bg-secondary-400 rounded-full flex justify-center items-center absolute -top-2 right-0 z-10 bg-white hover:bg-rose-400 hover:text-white transition-colors"
                  onClick={() => removeFile(file.name)}
                >
                  <ICONS.Close className="w-5 h-5" />
                </button>
                <p className="mt-2 text-neutral-500 text-[12px] font-medium text-center">
                  {file.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div
          {...getRootProps({
            className,
          })}
        >
          <input {...getInputProps()} />
          {isDragActive ? (
            <p>عکس را اینجا بنداز</p>
          ) : (
            <p>میتونی عکس را اینجا بندازی یا روی "انتخاب فایل" کلیک کنی</p>
          )}
        </div>
      )}
    </div>
  );
};
