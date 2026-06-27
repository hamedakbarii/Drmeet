"use client";

import { DialogUI } from "@/common/ui/dialogUI";
import { ErrorMessage } from "@hookform/error-message";
import { Controller, useForm } from "react-hook-form";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { FileUploadType } from "@/constants/enums";
import { useState } from "react";
import { AddSocialMedia } from "../service";
import { ButtonUI } from "@/common/ui/buttonUI";

const AddSocialSchema = z.object({
  name: z.string().min(1, "عنوان شبکه اجتماعی الزامی است"),
  address: z
    .string()
    .min(1, "آدرس شبکه اجتماعی الزامی است")
    .url("لطفاً یک آدرس معتبر وارد کنید"),
  picture: z
    .instanceof(File, { message: "فایل تصویر نامعتبر است" })
    .optional()
    .refine(
      (file) => {
        if (!file) return true;
        const validTypes = [
          "image/jpeg",
          "image/png",
          "image/jpg",
          "image/svg+xml",
          "image/webp",
        ];
        return validTypes.includes(file.type);
      },
      { message: "فرمت فایل باید JPEG, PNG, SVG یا WEBP باشد" },
    )
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 2 * 1024 * 1024;
      },
      { message: "حجم فایل نباید بیشتر از 2 مگابایت باشد" },
    ),
  pictureExtension: z.string().optional(),
});

interface IProps {
  onClose: () => void;
  centerId: number | null | undefined;
}

const AddSocialMediaModal = ({ onClose, centerId }: IProps) => {
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    setValue,
    watch,
  } = useForm<z.infer<typeof AddSocialSchema>>({
    defaultValues: {
      name: "",
      address: "",
      picture: undefined,
      pictureExtension: "",
    },
    resolver: zodResolver(AddSocialSchema),
  });

  const [picture, setPicture] = useState<any>();

  const handleAddSocialMedia = async () => {
    try {
      const res = AddSocialMedia({
        centerId,
        name: "",
        address: "",
        picture: "",
        pictureExtension: "",
      });
      console.log("--res:", res);
    } catch (err) {
      console.log(err);
    }
  };

  const onerror = (err: any) => {
    console.log("err", err);
  };

  return (
    <DialogUI
      onClose={onClose}
      open
      title="افزودن شبکه اجتماعی"
      maxWidth="md"
      fullWidth
    >
      <div className="h-[400px]">
        <form
          className="grid gap-2"
          onSubmit={handleSubmit(handleAddSocialMedia, onerror)}
        >
          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  fullWidth
                  label="عنوان"
                  required
                  // disabled={isSubmitting || isGlobalLoading}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="title"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="address"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  fullWidth
                  label="آدرس"
                  required
                  // disabled={isSubmitting || isGlobalLoading}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="title"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="picture"
              render={({ field }) => (
                <FileUploadUI
                  value={picture!}
                  onChange={(image) => {
                    if (Array.isArray(image)) {
                      setPicture(null!);
                      return;
                    }

                    setPicture(image);
                  }}
                  className="text-sm min-h-40"
                  fileUploadType={FileUploadType.Profile}
                  imageClassName="w-[270px] border border-black h-[130px] rounded-none"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="title"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>

          <div className="w-full flex justify-center items-center absolute bottom-0 left-0 right-0 p-2 gap-2">
            <ButtonUI
              type="submit"
              color="primary"
              className="!text-base !px-7 !py-1"
              // disabled={isSubmitting || isGlobalLoading}
              // loading={isSubmitting || isGlobalLoading}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              color="error"
              // onClick={handleClose}
              className="!text-base !px-7 !py-1"
              // disabled={isSubmitting || isGlobalLoading}
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      </div>
    </DialogUI>
  );
};

export default AddSocialMediaModal;
