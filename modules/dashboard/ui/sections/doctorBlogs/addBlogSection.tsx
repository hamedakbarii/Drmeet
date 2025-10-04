"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createBlog } from "../../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ImageUploadUI } from "@/common/ui/imageUploadUI";
import { AutocompleteMultipleUiKit } from "@/common/ui/autocompleteMultipleUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import RichTextEditor from "@/common/ui/richTextEditor";

import { useDoctorBlogsCtx } from "../../context/doctorBlogs";

import { AddBlogSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { FileUploadType } from "@/constants/enums/fileUploadType";

const defaultValues = {
  title: "",
  text: "",
  summaryText: "",
  imagePath: null,
  tags: [] as string[],
};

const tags = ["علمی", "پزشکی", "کاربردی", "اقتصادی"];

const tagOptions = tags.map((t, index) => ({
  label: t,
  value: index.toString(),
}));

export const AddBlogSection = () => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    handlers: { getBlogs },
  } = useDoctorBlogsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddBlogSchema>>({
    defaultValues,
    resolver: zodResolver(AddBlogSchema),
  });
  const [isPending, startTransition] = useTransition();

  const handleClose = () => {
    router.back();
    reset();
  };

  const onSubmit = (values: z.infer<typeof AddBlogSchema>) => {
    try {
      if (!userInfo || userInfo.userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      startTransition(async () => {
        let imagePath: string = "";
        if (values.imagePath) {
          imagePath = values.imagePath.base64;
        }

        const res = await createBlog({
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

  return (
    <div className="overflow-y-auto h-full">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 py-3 h-full">
        <div className="flex flex-col md:flex-row h-fit gap-4">
          <div className="space-y-2 w-full md:w-3/5">
            <Controller
              control={control}
              name="imagePath"
              render={({ field }) => (
                <ImageUploadUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  className="min-h-[200px]"
                  imageClassName="w-full border border-black min-h-[200px] rounded-none"
                  fileUploadType={FileUploadType.Blogs}
                  showFileName={false}
                />
              )}
            />
          </div>
          <div className="flex flex-col h-[200px] justify-between items-start gap-2 w-full md:w-2/3">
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
            <div className="space-y-2 w-full">
              <Controller
                control={control}
                name="summaryText"
                render={({ field }) => (
                  <TextFieldUI
                    {...field}
                    disabled={isPending}
                    fullWidth
                    label="خلاصه متن"
                    required
                  />
                )}
              />
              <ErrorMessage
                errors={errors}
                name="summaryText"
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2 w-full h-4/6">
          <Controller
            control={control}
            name="text"
            render={({ field }) => <RichTextEditor {...field} />}
          />
          <ErrorMessage
            errors={errors}
            name="text"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 flex items-center justify-center gap-2">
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
            className="!text-base !px-4 !py-1"
          >
            برگشت
          </ButtonUI>
        </div>
      </form>
    </div>
  );
};
