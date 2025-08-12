"use client";

import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import * as z from "zod";

import { ImageUploadUI } from "@/common/ui/imageUploadUI";

import { EditProfileSchema } from "@/constants/schemas";

export const ImageUploadSection = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<z.infer<typeof EditProfileSchema>>();

  return (
    <section>
      {/* <Controller
        control={control}
        name="profileImage"
        render={({ field }) => (
          <ImageUploadUI
            // TODO: Pass User profile Picture
            value={[]}
            onChange={field.onChange}
            className="p-6 text-center w-full max-w-xs lg:max-w-sm cursor-pointer min-h-[200px] flex items-center justify-center border-2 border-dashed animate- border-gray-400 text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors duration-200 rounded-md"
          />
        )}
      /> */}
      <ErrorMessage
        errors={errors}
        name="profileImage"
        render={({ message }) => (
          <p className="text-rose-500 text-sm">{message}</p>
        )}
      />
    </section>
  );
};
