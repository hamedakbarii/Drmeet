import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Divider } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createFeedback } from "@/modules/dashboard/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useFeedbackCtx } from "../../context/feedback";

import { Status } from "@/constants/enums";
import { AddFeedbackSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";

interface AddFeedbackProps {
  onClose: () => void;
}

const pointTypeOptions = [
  {
    label: "مثبت",
    value: Status.Active,
  },
  {
    label: "منفی",
    value: Status.DeActive,
  },
];

export const AddFeedback = ({ onClose }: AddFeedbackProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { selectedFeedback },
    handlers: { getFeedbackList },
  } = useFeedbackCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<z.infer<typeof AddFeedbackSchema>>({
    defaultValues: {
      text: "",
      type: "",
      points: [],
    },
    resolver: zodResolver(AddFeedbackSchema),
  });

  const [point, setPoint] = useState("");
  const [pointType, setPointType] = useState<ICustomAutoCompleteOptions<
    string,
    Status
  > | null>(null);
  const [pointErrors, setPointErrors] = useState<{
    point?: string;
    pointType?: string;
  }>({});
  const points = watch("points");

  const handleClose = () => {
    onClose();
  };

  const handleAddPoint = () => {
    if (!point)
      setPointErrors({
        point: "نکته مد نظر را وارد کنید",
      });
    if (!pointType)
      setPointErrors((prev) => ({
        ...prev,
        pointType: "نوع نکته مد نظر را وارد کنید",
      }));

    if (!point || !pointType) return;

    const isRedundant = points.find((p) => p.message === point);
    if (isRedundant) {
      setPoint("");
      setPointType(null);
      return;
    }

    setValue("points", [...points, { type: pointType.value, message: point }]);
    setPoint("");
    setPointType(null);
  };

  const handleRemovePoint = (message: string) => {
    const newPoints = points.filter((p) => p.message !== message);

    setValue("points", newPoints);
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddFeedbackSchema>) => {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return null;
      }

      const { centerId } = workPlace;

      const negativePoints: { message: string }[] = [];
      const positivePoints: { message: string }[] = [];

      values.points.forEach((p) => {
        if (p.type === Status.Active)
          positivePoints.push({ message: p.message });
        if (p.type === Status.DeActive)
          negativePoints.push({ message: p.message });
      });

      const res = await createFeedback({
        centerId,
        feedback: [
          {
            text: values.text,
            type: values.type,
            parentId: selectedFeedback ? selectedFeedback.id : undefined,
            negativePoints,
            positivePoints,
          },
        ],
      });
      if (!res) return null;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);

      await getFeedbackList();
      handleClose();
    }
  );

  return (
    <DialogUI open title="افزودن سوال" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Controller
            control={control}
            name="text"
            render={({ field }) => (
              <TextFieldUI {...field} disabled={isPending} label="سوال" />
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
        <div className="space-y-2">
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <TextFieldUI {...field} disabled={isPending} label="نوع سوال" />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="type"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <Divider>نکات</Divider>

        <div className="space-y-4">
          <div className="w-full">
            <TextFieldUI
              disabled={isPending}
              label="نکته"
              value={point}
              onChange={(v) => {
                setPoint(v);
                setPointErrors((prev) => ({ ...prev, point: undefined }));
              }}
            />
            {pointErrors.point && (
              <p className="text-rose-500 text-sm">{pointErrors.point}</p>
            )}
          </div>
          <div className="flex flex-1 items-center gap-2">
            <AutocompleteCustom
              disabled={isPending}
              fullWidth
              selectOption={pointTypeOptions}
              label="نوع نکته"
              value={pointType}
              onChange={(o) => {
                setPointType(o);
                setPointErrors((prev) => ({ ...prev, pointType: undefined }));
              }}
            />
            {pointErrors.pointType && (
              <p className="text-rose-500 text-sm">{pointErrors.pointType}</p>
            )}
            <TooltipUI title="افزودن نکته">
              <ButtonUI
                color="success"
                className="!min-w-fit !py-[10px]"
                onClick={handleAddPoint}
              >
                <ICONS.Add className="size-5" />
              </ButtonUI>
            </TooltipUI>
          </div>

          <div className="space-y-2">
            {points.map((p, index) => (
              <div
                key={index}
                className="w-full flex justify-between items-center border border-gray-200 rounded-sm p-2"
              >
                <div className="flex items-start gap-2">
                  {p.type === Status.Active && (
                    <ICONS.Plus className="size-5 text-green-600" />
                  )}
                  {p.type === Status.DeActive && (
                    <ICONS.Minus className="size-5 text-rose-600" />
                  )}
                  <p className="w-[150px] md:w-[250px] truncate">{p.message}</p>
                </div>

                <ButtonUI
                  color="error"
                  className="!min-w-fit"
                  onClick={() => handleRemovePoint(p.message)}
                >
                  <ICONS.Remove className="size-4" />
                </ButtonUI>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-1 justify-center items-center gap-2 mt-7">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="primary"
            className="!text-base !px-7 !py-1"
            onClick={handleSubmit(onSubmit)}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
