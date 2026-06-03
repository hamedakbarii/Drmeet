import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ICONS } from "@/constants/icons";
import { AddQASchema } from "@/constants/schemas";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createQA, updateQA } from "@/modules/dashboard/services";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useQACtx } from "../../context/qa";
import { z } from "zod";
import { useEffect, useMemo } from "react";

interface Props {
  onClose: () => void;
  selectedQA: any;
}

const emptyQA = {
  question: "",
  text: "",
};

export default function EditQA({ onClose, selectedQA }: Props) {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    handlers: { getQAList },
  } = useQACtx();

  // Transform selectedQA for the form - handle both single QA and array formats
  const defaultQuestions = useMemo(() => {
    if (!selectedQA) return [emptyQA];

    // If selectedQA has questions array (multiple QAs)
    if (selectedQA.questions && Array.isArray(selectedQA.questions)) {
      return selectedQA.questions;
    }

    // If selectedQA is a single QA object (has question and text fields)
    if (selectedQA.question !== undefined || selectedQA.text !== undefined) {
      return [
        {
          question: selectedQA.question || "",
          text: selectedQA.text || "",
        },
      ];
    }

    return [emptyQA];
  }, [selectedQA]);

  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
    reset,
  } = useForm<z.infer<typeof AddQASchema>>({
    defaultValues: {
      questions: defaultQuestions,
    },
    resolver: zodResolver(AddQASchema),
  });

  const questionList = watch("questions");

  // Populate form when selectedQA changes
  useEffect(() => {
    if (!selectedQA) {
      reset({ questions: [emptyQA] });
      return;
    }

    // Handle single QA object
    if (selectedQA.question !== undefined || selectedQA.text !== undefined) {
      reset({
        questions: [
          {
            question: selectedQA.question || "",
            text: selectedQA.text || "",
          },
        ],
      });
    }
    // Handle array of QAs
    else if (selectedQA.questions && Array.isArray(selectedQA.questions)) {
      reset({ questions: selectedQA.questions });
    }
    // Handle empty state
    else {
      reset({ questions: [emptyQA] });
    }
  }, [selectedQA, reset]);

  const handleClose = () => {
    onClose();
    // Reset form after a short delay to avoid flicker
    setTimeout(() => {
      reset({ questions: [emptyQA] });
    }, 300);
  };

  const onAdd = () => {
    const newArray = [...questionList, emptyQA];
    setValue("questions", newArray);
  };

  const onDelete = (index: number) => {
    const newPoints = questionList.filter((_, i) => i !== index);

    if (newPoints.length === 0) {
      return setValue("questions", [emptyQA]);
    }

    return setValue("questions", newPoints);
  };

  const isEditing = !!selectedQA?.id;

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddQASchema>) => {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
        );
        return null;
      }

      const { centerId } = workPlace;

      let res;

      if (isEditing && selectedQA.id) {
        const firstQuestion = values.questions[0];

        res = await updateQA({
          id: selectedQA.id,
          centerId,
          question: firstQuestion.question,
          text: firstQuestion.text,
        });
      } else {
        res = await createQA({
          centerId,
          centerQuestionAnwsers: values.questions,
        });
      }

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
      title={isEditing ? "ویرایش سوال متداول" : "افزودن سوال متداول"}
      onClose={handleClose}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="h-[150px]">
        <div className="overflow-y-auto">
          {!isEditing && (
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
          )}

          {questionList.map((item, index) => (
            <div
              key={index}
              className="w-full flex flex-col sm:flex-row gap-1.5 border border-gray-200 rounded-sm p-1.5 mb-2"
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
                    <TextFieldUI {...field} fullWidth label="جواب" />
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

              {!isEditing && (
                <TooltipUI title="حذف">
                  <ButtonUI
                    disabled={isPending}
                    color="error"
                    onClick={() => onDelete(index)}
                    className="sm:!mr-auto !min-w-fit !min-h-[39px] size-fit"
                  >
                    <ICONS.Remove className="size-5" />
                  </ButtonUI>
                </TooltipUI>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-1 justify-center items-center gap-2 mt-7">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
}
