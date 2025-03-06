"use client";

import * as z from "zod";
import toast from "react-hot-toast";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";

import { FakeApiCallResponse } from "@/modules/doctors/service/interface/IDoctor";

import { ButtonUI } from "@/components/ui/buttonUI";
import { TextFieldUI } from "@/components/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import { RespondCommentSchema } from "@/constants/schema";

interface AddCommentProps {
  inputFieldLabel: string;
  submitLabel?: string;
  cancelLabel?: string;
  multiline?: boolean;
  rows?: number;
  apiCall: (message: string) => Promise<FakeApiCallResponse>;
  handleClose?: () => void;
}

export const AddComment = ({
  inputFieldLabel,
  submitLabel,
  cancelLabel,
  multiline,
  rows,
  apiCall,
  handleClose,
}: AddCommentProps) => {
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof RespondCommentSchema>>({
    defaultValues: {
      message: "",
    },
    resolver: zodResolver(RespondCommentSchema),
  });

  const onSubmit = async (values: z.infer<typeof RespondCommentSchema>) => {
    try {
      const response = await apiCall(values.message);
      if (response.errors) return toast.error(response.errors);
      else toast.success(response.message);

      reset();
      handleClose && handleClose();
    } catch (error) {
      console.log("ERROR_IN_SUBMITTING_COMMENT", error);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-2">
      <div className="w-full">
        <label htmlFor="message">{inputFieldLabel}</label>
        <Controller
          name="message"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              id="message"
              disabled={isSubmitting}
              multiline={multiline}
              rows={rows}
            />
          )}
        />
        <div className="flex items-center justify-end gap-2 mt-7">
          <ButtonUI
            disabled={isSubmitting}
            type="submit"
            className="!text-base !min-w-fit !bg-gray-100 hover:!bg-gray-50 !shadow-none !p-2 !text-green-600 disabled:!text-green-600/50 hover:!text-green-500"
          >
            <ICONS.Send className="size-5.5 ml-2" />
            {submitLabel ?? "ثبت"}
          </ButtonUI>
          {handleClose && (
            <ButtonUI
              disabled={isSubmitting}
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
      <ErrorMessage
        name="message"
        errors={errors}
        render={({ message }) => (
          <p className="text-rose-500 text-sm">{message}</p>
        )}
      />
    </form>
  );
};
