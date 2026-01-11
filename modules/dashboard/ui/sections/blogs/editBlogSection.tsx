"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import { Skeleton } from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { editBlog } from "../../../services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";
const RichTextEditor = dynamic(() => import("@/common/ui/richTextEditor"), {
  ssr: false,
});
import { TagInputUI } from "@/common/ui/tagInputUI";

import { EditBlogSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { FileUploadType } from "@/constants/enums/fileUploadType";
import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";

interface EditBlogSectionProps {
  blog: IGetBlogByIdResponse;
}

const EditBlogSection = ({ blog }: EditBlogSectionProps) => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof EditBlogSchema>>({
    defaultValues: {
      title: blog.title,
      text: blog.text,
      summaryText: blog.summaryText,
      picture: blog.imagePath,
      tags: blog.tags.split(","),
    },
    resolver: zodResolver(EditBlogSchema),
  });

  const handleClose = () => {
    reset();
    router.back();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditBlogSchema>, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.some((r) => [User.Doctor, User.Center].includes(r))
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
      if (!blog) return;

      const { centerId } = workPlace;
      let picture: string = "";
      let pictureExtension: string = "";
      if (typeof values.picture === "string") {
        picture = values.picture;
        pictureExtension = values.picture.substring(
          values.picture.lastIndexOf(".")
        );
      } else {
        picture = values.picture.base64;
        pictureExtension =
          `.${values.picture.path.split(".").pop()?.toLocaleLowerCase()}` ||
          ".png";
      }

      const res = await editBlog(
        {
          id: blog.id,
          centerId,
          summaryText: values.summaryText,
          title: values.title,
          text: values.text,
          picture,
          pictureExtension,
          tags: values.tags,
        },
        {
          signal,
        }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_ADD_BLOG", error)
  );

  return (
    <div className="overflow-y-auto h-full">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 py-3 h-full">
        <div className="flex flex-col md:flex-row h-fit gap-4">
          <div className="space-y-2 w-full md:w-3/5">
            <Controller
              control={control}
              name="picture"
              render={({ field }) => (
                <FileUploadUI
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
                  <TagInputUI {...field} label="برچسب" required limitTags={4} />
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

const EditBlogSkeleton = () => (
  <div className="overflow-y-auto h-full">
    <div className="space-y-5 py-3 h-full">
      <div className="flex flex-col md:flex-row h-fit gap-4">
        <Skeleton
          variant="rectangular"
          className="!h-[200px] !rounded-sm !w-full md:!w-3/5"
        />
        <div className="flex flex-col h-[200px] justify-between items-start gap-2 w-full md:w-2/3">
          <Skeleton
            variant="rectangular"
            className="!w-full !h-12 !rounded-sm"
          />
          <Skeleton
            variant="rectangular"
            className="!w-full !h-12 !rounded-sm"
          />
          <Skeleton
            variant="rectangular"
            className="!w-full !h-12 !rounded-sm"
          />
        </div>
      </div>

      <div className="space-y-2 w-full h-3/5">
        <Skeleton variant="rectangular" className="!size-full !rounded-sm" />
      </div>

      <div className="sticky bottom-0 flex items-center justify-center gap-2">
        <Skeleton
          variant="rectangular"
          className="!w-[70px] !h-8.5 !rounded-sm"
        />
        <Skeleton variant="rectangular" className="!w-20 !h-8.5 !rounded-sm" />
      </div>
    </div>
  </div>
);

export { EditBlogSection, EditBlogSkeleton };
