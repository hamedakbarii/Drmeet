import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import moment from "jalali-moment";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createSlider } from "../../../../services";
import { AccessControl } from "@/lib/accessControl";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";

import { useCenterSlidersCtx } from "../../../context/sliders";

import { AddSliderSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { FileUploadType } from "@/constants/enums/fileUploadType";

const today = utils("fa").getToday();

interface AddSliderProps {
  onClose: () => void;
}

const defaultValues = {
  title: "",
  picture: undefined,
  expireDate: undefined,
};

export const AddSlider = ({ onClose }: AddSliderProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    handlers: { getSliders },
  } = useCenterSlidersCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddSliderSchema>>({
    defaultValues,
    resolver: zodResolver(AddSliderSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddSliderSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      let expireDate: string | null = null;

      if (values.expireDate) {
        const { year, month, day } = values.expireDate;
        expireDate = moment
          .from(`${year}/${month}/${day}`, "fa", "YYYY/M/D")
          .locale("en")
          .utc()
          .toISOString();
      }

      const picture = values.picture.base64;
      const pictureExtension =
        `.${values.picture.path.split(".").pop()?.toLocaleLowerCase()}` ||
        ".png";

      const res = await createSlider(
        {
          title: values.title,
          picture,
          pictureExtension,
          centerId: userInfo!.user.personalInfo.customId,
          expireDate: expireDate ?? undefined,
        },
        { signal }
      );
      if (!res) return;

      return res.message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
      getSliders();
      handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_ADD_BLOG_MODAL", error)
  );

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
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 px-3"
        >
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

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="expireDate"
              render={({ field }) => (
                <DatePickerUI
                  {...field}
                  disabled={isPending}
                  mode="single"
                  fullWidth
                  value={field.value ?? null}
                  minimummDate={today}
                  placeholder="تاریخ انقضا"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="expireDate"
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>

          <div className="col-span-2 space-y-2">
            <Controller
              control={control}
              name="picture"
              render={({ field }) => (
                <FileUploadUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  imageClassName="w-full max-w-full border border-black min-h-[344px] rounded-none"
                  fileUploadType={FileUploadType.Banner}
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

          <div className="col-span-2 sticky bottom-0 bg-white flex items-center justify-center gap-2 py-1">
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
