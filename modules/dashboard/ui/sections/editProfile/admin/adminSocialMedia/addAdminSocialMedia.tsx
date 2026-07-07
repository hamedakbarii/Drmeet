"use client";

import { DialogUI } from "@/common/ui/dialogUI";
import { Controller, useForm } from "react-hook-form";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { FileUploadType } from "@/constants/enums";
import { useState } from "react";
import { ButtonUI } from "@/common/ui/buttonUI";
import { z } from "zod";
import { AddSocialSchema } from "../../center/socialMedia/schema";
import { AddSocialMedia } from "../../center/socialMedia/service";

interface IProps {
  onClose: () => void;
  centerId: number | null | undefined;
}

const AddAdminSocialMedia = ({ onClose, centerId }: IProps) => {
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    setValue,
    // watch,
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

  const handleAddSocialMedia = async (
    data: z.infer<typeof AddSocialSchema>,
  ) => {
    try {
      const payload = {
        centerId,
        name: data.name,
        address: data.address,
        picture: (data.picture as any)?.base64 || "",
        pictureExtension: data.picture
          ? data.picture.name.split(".").pop() || ""
          : "",
      };

      const res = await AddSocialMedia(payload);
      console.log("--res:", res);

      onClose();
      reset();
    } catch (err) {
      console.log("Error in submitting:", err);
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
              render={({ field, fieldState }) => (
                <TextFieldUI
                  {...field}
                  fullWidth
                  label="عنوان"
                  required
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
          </div>

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="address"
              render={({ field, fieldState }) => (
                <TextFieldUI
                  {...field}
                  fullWidth
                  label="آدرس"
                  required
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
          </div>

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="picture"
              render={({ field, fieldState }) => (
                <FileUploadUI
                  value={picture!}
                  onChange={(image: any) => {
                    if (Array.isArray(image)) {
                      setPicture(null!);
                      setValue("picture", undefined);
                      return;
                    }
                    setPicture(image);
                    setValue("picture", image);
                  }}
                  className="text-sm min-h-40"
                  fileUploadType={FileUploadType.Profile}
                  imageClassName="w-[270px] border border-black h-[130px] rounded-none"
                />
              )}
            />
            {errors.picture && (
              <p className="text-rose-500 text-sm mr-1.5">
                {errors.picture.message}
              </p>
            )}
          </div>

          <div className="w-full flex justify-center items-center absolute bottom-0 left-0 right-0 p-2 gap-2">
            <ButtonUI
              type="submit"
              color="primary"
              className="!text-base !px-7 !py-1"
              disabled={isSubmitting}
              loading={isSubmitting}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              color="error"
              onClick={onClose}
              className="!text-base !px-7 !py-1"
              disabled={isSubmitting}
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      </div>
    </DialogUI>
  );
};

export default AddAdminSocialMedia;
