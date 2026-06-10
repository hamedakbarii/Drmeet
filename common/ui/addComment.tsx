"use client";

import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormLabel } from "@mui/material";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { Stars } from "@/common/ui/stars";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";

interface AddCommentProps<T extends z.ZodTypeAny> {
  commentSchema: T;
  defaultValues?: Partial<z.infer<T>>;
  submitLabel?: string;
  cancelLabel?: string;
  apiCall: (comment: z.infer<T>, signal: AbortSignal) => Promise<boolean>;
  handleClose?: () => void;
}

export const AddComment = <T extends z.ZodTypeAny>({
  commentSchema,
  defaultValues,
  submitLabel,
  cancelLabel,
  apiCall,
  handleClose,
}: AddCommentProps<T>) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const form = useForm<z.infer<T>>({
    resolver: zodResolver(commentSchema),
    defaultValues: (() => {
      // provide a strongly typed fallback for known fields
      const baseDefaults: Record<string, unknown> = {
        subject: "",
        text: "",
        score: 0,
      };

      return {
        ...baseDefaults,
        ...defaultValues,
      } as z.infer<T>;
    })(),
  });

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = form;

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<T>, { signal }) => {
      if (!userInfo) {
        toast.error("برای ثبت نظر ابتدا باید وارد شوید");
        return;
      }

      const isSuccess = await apiCall(values, signal);
      return isSuccess;
    },
    () => {
      reset();
      handleClose?.();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_COMMENT", error),
  );

  // TODO: Remove any and put actual type
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full my-2">
      <div className="w-full space-y-4">
        <div className="w-full flex flex-col md:flex-row items-center justify-between">
          <div className="space-y-1 w-4/6">
            <Controller
              name={"subject" as any}
              control={control}
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  label="موضوع"
                />
              )}
            />
            <ErrorMessage
              name={"subject" as any}
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 w-2/6 flex flex-col items-center justify-center">
            <FormLabel>میزان رضایت</FormLabel>
            <Controller
              name={"score" as any}
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="flex justify-center items-center gap-1"
                />
              )}
            />
            <ErrorMessage
              name={"score" as any}
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>

        <div className="!space-y-1">
          <Controller
            name={"text" as any}
            control={control}
            render={({ field }) => (
              <TextFieldUI
                {...field}
                fullWidth
                label="متن"
                disabled={isPending}
                multiline
                rows={3}
              />
            )}
          />
          <ErrorMessage
            name={"text" as any}
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="flex items-center justify-end gap-2 mt-7">
          <ButtonUI
            disabled={isPending}
            type="submit"
            className="!text-base !min-w-fit !bg-gray-100 hover:!bg-gray-50 !shadow-none !p-2 !text-green-600 disabled:!text-green-600/50 hover:!text-green-500"
          >
            <ICONS.Send className="size-5.5 ml-2" />
            {submitLabel ?? "ثبت"}
          </ButtonUI>

          {handleClose && (
            <ButtonUI
              disabled={isPending}
              type="button"
              onClick={handleClose}
              className="!text-base !min-w-fit !bg-gray-100 hover:!bg-gray-50 !shadow-none !p-2 !text-rose-600 disabled:!text-rose-600/50 hover:!text-rose-500"
            >
              <ICONS.Close className="size-5.5 ml-2" />
              {cancelLabel ?? "لغو"}
            </ButtonUI>
          )}
        </div>
      </div>
    </form>
  );
};
