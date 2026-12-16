"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";
import { MenuItem } from "@mui/material";

import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createBlog, getBlogCategories } from "../../../services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
// import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
const RichTextEditor = dynamic(() => import("@/common/ui/richTextEditor"), {
  ssr: false,
});
import { TagInputUI } from "@/common/ui/tagInputUI";

import { AddBlogSchema } from "@/constants/schemas";
import {
  User,
  //  FileUploadType
} from "@/constants/enums";
import { useRef } from "react";
import { ICONS } from "@/constants/icons";

type IForm = z.infer<typeof AddBlogSchema>;

const defaultValues: Partial<IForm> = {
  blogCategoryId: undefined,
  title: "",
  text: "",
  summaryText: "",
  picture: undefined,
  tags: [] as string[],
};

export const AddBlogSection = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    [],
  );

  useEffect(() => {
    getBlogCategories().then((data) => {
      if (data) setCategories(data);
    });
  }, []);
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<IForm>({
    defaultValues,
    resolver: zodResolver(AddBlogSchema),
  });

  const handleClose = () => {
    router.back();
    reset();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center, User.Doctor],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        toast.error(message || "دسترسی غیرمجاز");
        return null;
      }

      if (!workPlace || !workPlace.centerId) {
        toast.error("مرکز فعال یافت نشد.");
        return null;
      }

      const { centerId } = workPlace;

      const picture = values.picture.base64;
      const pictureExtension =
        `.${values.picture.path.split(".").pop()?.toLocaleLowerCase()}` ||
        ".png";

      const res = await createBlog(
        {
          centerId,
          blogCategoryId: values.blogCategoryId,
          title: values.title,
          summaryText: values.summaryText,
          text: values.text,
          picture,
          pictureExtension,
          tags: values.tags,
        },
        { signal },
      );
      if (!res) return;

      console.log("--res:", res);

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      handleClose();
    },
    (error) => {
      console.log("ERROR_IN_SUBMITTING_ADD_BLOG", error);
    },
  );

  const onerror = (err: any) => {
    console.log("err", err);
  };

  return (
    <div className="overflow-y-auto h-full">
      <form
        onSubmit={handleSubmit(onSubmit, onerror)}
        className="space-y-5 py-3 h-full"
      >
        {/* Title */}
        <div className="flex flex-col md:flex-row h-fit gap-4">
          <div className="flex flex-col items-start gap-2 w-full">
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
                  <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                )}
              />
            </div>

            <div className="space-y-2 w-full">
              <Controller
                control={control}
                name="blogCategoryId"
                render={({ field }) => (
                  <TextFieldUI
                    {...field}
                    value={field.value ?? ""}
                    onChange={(value) => field.onChange(Number(value))}
                    disabled={isPending}
                    fullWidth
                    select
                    label="دسته‌بندی"
                    required
                  >
                    {categories.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </TextFieldUI>
                )}
              />
              <ErrorMessage
                errors={errors}
                name="blogCategoryId"
                render={({ message }) => (
                  <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                )}
              />
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="space-y-2 w-full h-[450px]">
          <Controller
            control={control}
            name="text"
            render={({ field }) => (
              <RichTextEditor {...field} disabled={isPending} />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="text"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2 w-full">
          <Controller
            control={control}
            name="tags"
            render={({ field }) => (
              <TagInputUI
                {...field}
                disabled={isPending}
                label="برچسب"
                required
                limitTags={4}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="tags"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        {/* Upload */}
        <div className="mt-10 flex gap-2 items-center">
          <span>پیوست:</span>
          <Controller
            control={control}
            name="picture"
            render={({ field }) => (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="file"
                  className="hidden"
                  disabled={isPending}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (!file) return;

                    const reader = new FileReader();

                    reader.onloadend = () => {
                      const enrichedFile = Object.assign(file, {
                        preview: URL.createObjectURL(file),
                        base64: reader.result as string,
                        path: file.name,
                      });

                      field.onChange(enrichedFile);
                    };

                    reader.readAsDataURL(file);
                  }}
                />

                <label
                  htmlFor="file"
                  className="bg-gray-700 text-white p-1 text-xs rounded-sm cursor-pointer"
                >
                  انتخاب فایل
                </label>

                {field.value?.preview && (
                  <div className="w-full max-w-[100px] border border-gray-300 rounded-md relative">
                    <img
                      src={field.value.preview}
                      alt="preview"
                      className="w-full h-auto object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        URL.revokeObjectURL(field.value.preview);

                        field.onChange(undefined);

                        if (fileInputRef.current) {
                          fileInputRef.current.value = "";
                        }
                      }}
                      className="absolute -top-2 z-10 -right-2 bg-red-500 text-white text-xs p-0.5 rounded cursor-pointer"
                    >
                      <ICONS.Close size={15} />
                    </button>
                  </div>
                )}
              </>
            )}
          />
          <ErrorMessage
            errors={errors}
            name="picture"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 flex items-center justify-center gap-2">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onSubmit={handleSubmit(onSubmit)}
            cancelLabel="برگشت"
            onCancel={handleClose}
          />
        </div>
      </form>
    </div>
  );
};
