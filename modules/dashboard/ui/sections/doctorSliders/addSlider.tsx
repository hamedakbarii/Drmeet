import { z } from "zod";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createSlider } from "../../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ImageUploadUI } from "@/common/ui/imageUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useDoctorSlidersCtx } from "../../context/doctorSliders";

import { AddSliderSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

interface AddSliderProps {
  onClose: () => void;
}

const defaultValues = {
  title: "",
  imagePath: undefined,
};

export const AddSlider = ({ onClose }: AddSliderProps) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);
  const {
    handlers: { getSliders },
  } = useDoctorSlidersCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddSliderSchema>>({
    defaultValues,
    resolver: zodResolver(AddSliderSchema),
  });
  const [isPending, startTransition] = useTransition();

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (values: z.infer<typeof AddSliderSchema>) => {
    try {
      // if (!user || userType !== User.Doctor)
      //   return console.error(
      //     "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
      //   );

      startTransition(async () => {
        const res = await createSlider({
          title: values.title,
          imagePath: values.imagePath.base64,
        });
        if (!res) return;

        const { message } = res;

        toast.success(message);
        getSliders();
        handleClose();
      });
    } catch (error) {
      console.log("ERROR_IN_SUBMITTING_ADD_BLOG_MODAL", error);
    }
  };

  const title = "افزودن بنر";

  return (
    <DialogUI
      title={title}
      open
      onClose={handleClose}
      maxWidth="md"
      contentClassName="!px-0"
    >
      <div className="pt-2 overflow-y-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-3">
          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="title"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  label="عنوان"
                  required
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="title"
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>

          <div className="space-y-2">
            <Controller
              control={control}
              name="imagePath"
              render={({ field }) => (
                <ImageUploadUI
                  {...field}
                  disabled={isPending}
                  className="p-6 text-center w-full cursor-pointer min-h-[370px] flex items-center justify-center border-2 border-dashed animate- border-gray-400 text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors duration-200 rounded-md"
                  imageClassName="w-full max-w-full border border-black min-h-[344px] rounded-none"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="imagePath"
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>

          <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-1">
            <ButtonUI
              loading={isPending}
              type="submit"
              color="secondary"
              className="!text-base !px-7 !py-1"
              onClick={handleSubmit(onSubmit)}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              disabled={isPending}
              color="error"
              onClick={handleClose}
              className="!text-base !px-7 !py-1"
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      </div>
    </DialogUI>
  );
};
