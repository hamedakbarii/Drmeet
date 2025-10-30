import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";

import { useQACtx } from "../../context/qa";

import { AddQASchema } from "@/constants/schemas";
import { createQA } from "@/modules/dashboard/services";
import { Status } from "@/constants/enums/status";
import toast from "react-hot-toast";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ErrorMessage } from "@hookform/error-message";
import { Divider } from "@mui/material";
import { useState } from "react";
import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { ICONS } from "@/constants/icons";
import { TooltipUI } from "@/common/ui/tooltipUI";

interface AddQAProps {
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

const AddQA = ({ onClose }: AddQAProps) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { selectedQA },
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
      text: "",
      type: "",
      points: [],
    },
    resolver: zodResolver(AddQASchema),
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

    console.log("CALLED!!!");
    setValue("points", [...points, { type: pointType.value, message: point }]);
    setPoint("");
    setPointType(null);
  };

  console.log({ points });

  const handleRemovePoint = (message: string) => {
    const newPoints = points.filter((p) => p.message !== message);

    setValue("points", newPoints);
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddQASchema>) => {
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

      const res = await createQA({
        centerId,
        questionAnswer: [
          {
            text: values.text,
            type: values.type,
            parentId: selectedQA ? selectedQA.id : undefined,
            negativePoints,
            positivePoints,
            createDate: new Date().toISOString(),
          },
        ],
      });
      if (!res) return null;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);

      await getQAList();
      handleClose();
    }
  );

  return (
    <DialogUI open title="افزودن سوال" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex items-center gap-2">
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
                <p className="text-rose-500 text-sm">{message}</p>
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
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>
        </div>

        <Divider>نکات</Divider>

        <div className="space-y-4">
          <div className="flex items-start gap-2 w-full">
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
            <div className="w-full">
              <AutocompleteCustom
                disabled={isPending}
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
            </div>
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

          <div className="grid grid-col-1 sm:grid-cols-2 gap-3">
            {points.map((p, index) => (
              <div key={index} className="flex justify-between items-center border border-gray-200 rounded-sm p-2">
                <div className="flex items-start gap-2">
                  {p.type === Status.Active && (
                    <ICONS.Plus className="size-5 text-green-600" />
                  )}
                  {p.type === Status.DeActive && (
                    <ICONS.Minus className="size-5 text-rose-600" />
                  )}
                  <p>{p.message}</p>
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
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
export default AddQA;
