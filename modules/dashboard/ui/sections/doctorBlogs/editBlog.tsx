import { z } from "zod";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { editBlog } from "../../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ImageUploadUI } from "@/common/ui/imageUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteMultipleUiKit } from "@/common/ui/autocompleteMultipleUI";

import { useDoctorBlogsCtx } from "../../context/doctorBlogs";

import { EditBlogSchema, BLOG_MAXIMUM_LENGTH } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

interface AddBlogProps {
  onClose: () => void;
}

const tags = ["علمی", "پزشکی", "کاربردی", "اقتصادی"];

const tagOptions = tags.map((t, index) => ({
  label: t,
  value: index.toString(),
}));

export const EditBlog = ({ onClose }: AddBlogProps) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);
  const {
    states: { selectedDoctorBlog },
    handlers: { getBlogs },
  } = useDoctorBlogsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof EditBlogSchema>>({
    defaultValues: {
      title: selectedDoctorBlog?.title,
      text: selectedDoctorBlog?.text,
      imagePath: selectedDoctorBlog?.picture,
      tags: selectedDoctorBlog?.tags,
    },
    resolver: zodResolver(EditBlogSchema),
  });
  const [isPending, startTransition] = useTransition();

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (values: z.infer<typeof EditBlogSchema>) => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      if (!selectedDoctorBlog) return;

      startTransition(async () => {
        let imagePath: string = "";
        if (values.imagePath) {
          if (typeof values.imagePath === "string")
            imagePath = values.imagePath;
          else imagePath = values.imagePath.base64;
        }

        const res = await editBlog({
          id: selectedDoctorBlog.id,
          title: values.title,
          text: values.text,
          imagePath: !!imagePath ? imagePath : undefined,
          tags: values.tags,
        });
        if (!res) return;

        const { message } = res;

        toast.success(message);
        getBlogs();
        handleClose();
      });
    } catch (error) {
      console.log("ERROR_IN_SUBMITTING_ADD_BLOG_MODAL", error);
    }
  };

  const title = `ویرایش مقاله ${selectedDoctorBlog?.title}`;

  return (
    <DialogUI
      title={title}
      open
      onClose={handleClose}
      maxWidth="md"
      contentClassName="!px-0"
    >
      <div className="pt-2 h-[700px] overflow-y-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-3">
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
          </div>

          <div className="flex items-start gap-2">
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
                name="tags"
                render={({ field }) => (
                  <AutocompleteMultipleUiKit
                    disabled={isPending}
                    requierd
                    fullWidth
                    limitTags={3}
                    label="برچسب‌"
                    selectOption={tagOptions}
                    value={tagOptions.filter((o) =>
                      field.value.includes(o.label)
                    )}
                    onChange={(o) => field.onChange(o.map((o) => o.label))}
                  />
                )}
              />
              <ErrorMessage
                errors={errors}
                name="tags"
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          </div>

          <div className="space-y-2 w-full">
            <Controller
              control={control}
              name="text"
              render={({ field }) => (
                <div className="relative">
                  <TextFieldUI
                    {...field}
                    disabled={isPending}
                    fullWidth
                    label="متن"
                    required
                    multiline
                    minRows={5}
                    onChange={(v) => {
                      if (v.length <= BLOG_MAXIMUM_LENGTH)
                        return field.onChange(v);
                      else
                        return field.onChange(v.slice(0, BLOG_MAXIMUM_LENGTH));
                    }}
                  />
                  <p className="absolute -bottom-2 left-1.5 cursor-default bg-white shadow-sm px-2 py-1 border border-gray-300 rounded-sm text-xs">
                    {`${toPersianDigits(
                      BLOG_MAXIMUM_LENGTH
                    )} / ${toPersianDigits(field.value.length)}`}
                  </p>
                </div>
              )}
            />
            <ErrorMessage
              errors={errors}
              name="text"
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
