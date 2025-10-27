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
import { CreateCommentSchema } from "@/constants/schemas";

interface AddCommentProps {
  submitLabel?: string;
  cancelLabel?: string;
  apiCall: (
    comment: z.infer<typeof CreateCommentSchema>,
    signal: AbortSignal
  ) => Promise<boolean>;
  handleClose?: () => void;
}

export const AddComment = ({
  submitLabel,
  cancelLabel,
  apiCall,
  handleClose,
}: AddCommentProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof CreateCommentSchema>>({
    defaultValues: {
      subject: "",
      text: "",
      score: 0,
    },
    resolver: zodResolver(CreateCommentSchema),
  });

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof CreateCommentSchema>, { signal }) => {
      if (!userInfo) {
        toast.error("برای ثبت نظر ابتدا باید وارد شوید");

        return;
      }

      const isSuccess = await apiCall(values, signal);

      return isSuccess;
    },
    () => {
      reset();
      if (handleClose) handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_COMMENT", error)
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full my-2">
      <div className="w-full space-y-4">
        <div className="w-full flex flex-col md:flex-row items-center justify-between">
          <div className="space-y-1 w-4/6">
            <Controller
              name="subject"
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
              name="subject"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 w-2/6 flex flex-col items-center">
            <FormLabel>میزان رضایت</FormLabel>
            <Controller
              name="score"
              control={control}
              render={({ field }) => (
                <Stars {...field} disabled={isPending} className="space-x-3" />
              )}
            />
            <ErrorMessage
              name="score"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>
        </div>
        <div className="space-y-1">
          <Controller
            name="text"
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
            name="text"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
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
