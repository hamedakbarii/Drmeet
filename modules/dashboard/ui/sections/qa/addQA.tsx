"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createQA } from "@/modules/dashboard/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { SubmitButtons } from "@/common/ui/submitButtons";

import { useQACtx } from "../../context/qa";

import { AddQASchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";

interface AddQAProps {
  onClose: () => void;
}

const emptyQA = {
  question: "",
  text: "",
};

export const AddQA = ({ onClose }: AddQAProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    handlers: { getQAList },
  } = useQACtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<z.infer<typeof AddQASchema>>({
    defaultValues: {
      questions: [emptyQA],
    },
    resolver: zodResolver(AddQASchema),
  });

  const questionList = watch("questions");

  const handleClose = () => {
    onClose();
  };

  const onAdd = () => {
    const newArray = [...questionList, emptyQA];
    setValue("questions", newArray);
  };

  const onDelete = (question: string) => {
    const newPoints = questionList.filter((p) => p.question !== question);

    if (newPoints.length === 0) return setValue("questions", [emptyQA]);

    return setValue("questions", newPoints);
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddQASchema>) => {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
        );
        return null;
      }

      const { centerId } = workPlace;

      const res = await createQA({
        centerId,
        centerQuestionAnwsers: values.questions,
      });
      if (!res) return null;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);

      await getQAList();
      handleClose();
    },
  );

  return (
    <DialogUI
      open
      title="افزودن سوال"
      onClose={handleClose}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 h-[300px]">
        <div className="!space-y-3 max-h-56 overflow-y-auto">
          <TooltipUI title="افزودن فیلد">
            <ButtonUI
              disabled={isPending}
              color="success"
              onClick={onAdd}
              className="!min-w-fit !mb-4"
            >
              <ICONS.Add className="size-5" />
            </ButtonUI>
          </TooltipUI>

          {questionList.map((item, index) => (
            <div
              key={index}
              className="w-full flex flex-col sm:flex-row gap-1.5 border border-gray-200 rounded-sm p-1.5"
            >
              <div className="!space-y-1 w-full sm:w-1/2">
                <Controller
                  control={control}
                  name={`questions.${index}.question`}
                  render={({ field }) => (
                    <TextFieldUI {...field} fullWidth label="سوال" />
                  )}
                />
                <ErrorMessage
                  errors={errors}
                  name={`questions.${index}.question`}
                  render={({ message }) => (
                    <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                  )}
                />
              </div>
              <div className="!space-y-1 w-full sm:w-1/2">
                <Controller
                  control={control}
                  name={`questions.${index}.text`}
                  render={({ field }) => (
                    <TextFieldUI {...field} label="جواب" />
                  )}
                />
                <ErrorMessage
                  errors={errors}
                  name={`questions.${index}.text`}
                  render={({ message }) => (
                    <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                  )}
                />
              </div>

              <TooltipUI title="حذف">
                <ButtonUI
                  disabled={isPending}
                  color="error"
                  onClick={() => onDelete(item.question)}
                  className="sm:!mr-auto !min-w-fit !min-h-[39px] size-fit"
                >
                  <ICONS.Remove className="size-5" />
                </ButtonUI>
              </TooltipUI>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-1/2">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
