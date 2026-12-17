import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import moment from "jalali-moment";

import { AccessControl } from "@/lib/accessControl";
import fileHelper from "@/lib/fileHelper";
import { editSlider } from "../../../../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { isoToJalali } from "@/lib/dateTimeHelper";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";

import { useCenterSlidersCtx } from "../../../context/sliders";

import { EditSliderSchema } from "@/constants/schemas";
import { User } from "@/constants/enums";
import { FileUploadType } from "@/constants/enums";

const today = utils("fa").getToday();

interface AddSliderProps {
  onClose: () => void;
}

export const EditSlider = ({ onClose }: AddSliderProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { selectedCenterSlider },
    handlers: { getSliders },
  } = useCenterSlidersCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof EditSliderSchema>>({
    defaultValues: {
      title: selectedCenterSlider?.title,
      picture: selectedCenterSlider?.imagePath,
      expireDate: selectedCenterSlider?.expireDate
        ? isoToJalali(selectedCenterSlider.expireDate)
        : undefined,
    },
    resolver: zodResolver(EditSliderSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditSliderSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!selectedCenterSlider) return;

      let expireDate: string | null = null;

      if (values.expireDate) {
        const { year, month, day } = values.expireDate;
        expireDate = moment
          .from(`${year}/${month}/${day}`, "fa", "YYYY/M/D")
          .locale("en")
          .format("YYYY-MM-DDTHH:mm:ss.SSSZ");
      }

      let picture: string = "";
      let pictureExtension: string = "";
      try {
        if (typeof values.picture === "string") {
          pictureExtension = fileHelper().getPictureExtension(values.picture);
          picture = await fileHelper().toBase64FromPath(values.picture);
        } else {
          picture = fileHelper().stripBase64Prefix(values.picture.base64);
          pictureExtension = fileHelper().getPictureExtension(
            values.picture.path
          );
        }
      } catch (error) {
        console.log("ERROR_IN_CONVERTING_SLIDER_IMAGE", error);
        toast.error("بارگذاری تصویر اسلایدر با مشکل مواجه شد");
        return;
      }

      const res = await editSlider(
        {
          id: selectedCenterSlider.id,
          title: values.title,
          picture,
          pictureExtension,
          centerId: userInfo!.user.personalInfo.customId,
          expireDate: expireDate ?? undefined,
          status: selectedCenterSlider.status,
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

  const title = `ویرایش بنر ${selectedCenterSlider?.title}`;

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
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
                  minimummDate={today}
                  mode="single"
                  disabled={isPending}
                  fullWidth
                  placeholder="تاریخ انقضا"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="expireDate"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>

          <div className="col-span-2 sticky bottom-0 bg-white flex items-center justify-center gap-2 py-1">
            <ButtonUI
              loading={isPending}
              type="submit"
              color="primary"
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
