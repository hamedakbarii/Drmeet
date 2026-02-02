"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { TextFieldUI } from "./textFieldUI";
import { SubmitButtons } from "./submitButtons";
import { DialogUI } from "./dialogUI";

import {
  MAX_DESCRIPTION_LENGTH,
  RequestConsultationSchema,
} from "@/constants/schemas";

type IForm = z.infer<typeof RequestConsultationSchema>;
interface ConsultationModalProps {
  disabled?: boolean;
  serviceName: string;
  onClose: () => void;
  onSubmit: (values: IForm, signal: AbortSignal) => Promise<void> | void;
}

export const ConsultationModal = ({
  disabled,
  serviceName,
  onClose,
  onSubmit,
}: ConsultationModalProps) => {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm({
    defaultValues: {
      description: "",
    },
    resolver: zodResolver(RequestConsultationSchema),
  });

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit: onRequest } = useAbortableCall(
    async (values: IForm, { signal }) => onSubmit(values, signal)
  );

  return (
    <DialogUI open title={`درخواست ${serviceName}`} onClose={handleClose}>
      <form onSubmit={handleSubmit(onRequest)}>
        <div className="!space-y-1">
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <div className="relative">
                <TextFieldUI
                  {...field}
                  disabled={isPending || disabled}
                  fullWidth
                  label="توضیحات"
                  multiline
                  minRows={5}
                  value={field.value || ""}
                  onChange={(v) => {
                    if (v.length <= MAX_DESCRIPTION_LENGTH)
                      return field.onChange(v);

                    return field.onChange(v.slice(0, MAX_DESCRIPTION_LENGTH));
                  }}
                />
                <p className="absolute -bottom-2 left-1.5 cursor-default bg-white shadow-sm px-2 py-1 border border-gray-300 rounded-sm text-xs">
                  {`${toPersianDigits(
                    MAX_DESCRIPTION_LENGTH
                  )} / ${toPersianDigits((field.value || "").length)}`}
                </p>
              </div>
            )}
          />
          <ErrorMessage
            errors={errors}
            name="description"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="flex flex-1 justify-center items-center gap-2">
          <SubmitButtons
            loading={isPending}
            disabled={disabled}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
