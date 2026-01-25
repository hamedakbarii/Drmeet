"use client";

import { useState } from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormLabel } from "@mui/material";
import toast from "react-hot-toast";

import { createDoctorComment } from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { Stars } from "@/common/ui/stars";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { CreateCommentSchema } from "@/constants/schemas";
import { UnAuthorized } from "@/common/ui/unAuthorized";

interface AddDoctorCommentProps {
  doctorId: number;
  revalidateFn: () => Promise<void>;
}

export const AddDoctorComment = ({
  doctorId,
  revalidateFn,
}: AddDoctorCommentProps) => {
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
      behaviorScore: 0,
      economicEfficiencyScore: 0,
      recoveryScore: 0,
      treatmentQualityScore: 0,
    },
    resolver: zodResolver(CreateCommentSchema),
  });

  const [showAuthModal, setShowAuthModal] = useState(false);

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof CreateCommentSchema>, { signal }) => {
      if (!userInfo) {
        setShowAuthModal(true);

        return;
      }

      const res = await createDoctorComment(
        {
          doctorId,
          behaviorScore: values.behaviorScore,
          economicEfficiencyScore: values.economicEfficiencyScore,
          recoveryScore: values.recoveryScore,
          score: values.score,
          subject: values.subject,
          text: values.text,
          treatmentQualityScore: values.treatmentQualityScore,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);

      reset();
      await revalidateFn();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_COMMENT", error)
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full my-2">
      {showAuthModal && (
        <UnAuthorized onClose={() => setShowAuthModal(false)} />
      )}
      <div className="w-full space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5">
          <div className="space-y-1 mx-auto sm:mx-0">
            <FormLabel className="!text-sm">میزان رضایت کلی</FormLabel>
            <Controller
              name="score"
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="space-x-1"
                  iconSize={16}
                />
              )}
            />
            <ErrorMessage
              name="score"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 mx-auto sm:mx-0">
            <FormLabel className="!text-sm">نحوه برخورد</FormLabel>
            <Controller
              name="behaviorScore"
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="space-x-1"
                  iconSize={16}
                />
              )}
            />
            <ErrorMessage
              name="behaviorScore"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 mx-auto sm:mx-0">
            <FormLabel className="!text-sm">اقتصادی بودن</FormLabel>
            <Controller
              name="economicEfficiencyScore"
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="space-x-1"
                  iconSize={16}
                />
              )}
            />
            <ErrorMessage
              name="economicEfficiencyScore"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 mx-auto sm:mx-0">
            <FormLabel className="!text-sm">رضایت از درمان</FormLabel>
            <Controller
              name="recoveryScore"
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="space-x-1"
                  iconSize={16}
                />
              )}
            />
            <ErrorMessage
              name="recoveryScore"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1 mx-auto sm:mx-0">
            <FormLabel className="!text-sm">کیفیت درمان</FormLabel>
            <Controller
              name="treatmentQualityScore"
              control={control}
              render={({ field }) => (
                <Stars
                  {...field}
                  disabled={isPending}
                  className="space-x-1"
                  iconSize={16}
                />
              )}
            />
            <ErrorMessage
              name="treatmentQualityScore"
              errors={errors}
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>
        <div className="space-y-1 w-full">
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
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="!space-y-1">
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
            ثبت نظر
          </ButtonUI>
        </div>
      </div>
    </form>
  );
};
