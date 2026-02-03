"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { getDoctorsSelectList } from "@/modules/doctors/services";
import { toPersianDigits } from "@/lib/dateTimeHelper";
import { requestConsultation } from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useConsultationCtx } from "../../context/consultation";

import {
  AddConsultationSchema,
  MAX_DESCRIPTION_LENGTH,
} from "@/constants/schemas";
import {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  OnlineConsultationStatus,
} from "@/constants/enums";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

interface AddConsultationProps {
  onClose: () => void;
}
type IForm = z.infer<typeof AddConsultationSchema>;

const doctorServiceTypeOptions = Object.entries(DoctorServiceType)
  .filter(([, value]) => typeof value === "number")
  .slice(1)
  .map(([, value]) => ({
    label: DoctorServiceTypeLabel[value as DoctorServiceType],
    value: value as DoctorServiceType,
  }));
export const AddConsultation = ({ onClose }: AddConsultationProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<IForm>({
    defaultValues: {
      doctor: 0,
      service: 0,
      description: "",
    },
    resolver: zodResolver(AddConsultationSchema),
  });
  const {
    handlers: { getConsultaionList },
  } = useConsultationCtx();

  const [doctorsListOptions, setDoctorsListOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const handleClose = () => {
    onClose();
  };

  const loadDoctorsList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getDoctorsSelectList(
        {
          Q: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        }
      );
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.fullName,
        value: d.id,
        picture: d.picture?.startsWith("/") ? d.picture : null,
      }));
      setDoctorsListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options]
      );

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
    }
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      if (!userInfo) return null;

      const res = await requestConsultation(
        {
          consultationStatus: OnlineConsultationStatus.None,
          centerDoctorServicePricingId: values.service,
          description: values.description,
          patientId: userInfo.user.personalInfo.customId,
        },
        { signal }
      );
      if (!res) return null;

      res.message;
    },
    (message) => {
      if (message) toast.success(message);

      getConsultaionList({});
    }
  );

  return (
    <DialogUI open title="فرم درخواست" onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="!space-y-1">
          <Controller
            name="doctor"
            control={control}
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                label="پزشک"
                selectOption={doctorsListOptions}
                value={
                  doctorsListOptions.find((o) => o.value === field.value) ||
                  null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                onLoadMore={loadDoctorsList}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="doctor"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="!space-y-1">
          <Controller
            name="service"
            control={control}
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                label="خدمت"
                selectOption={doctorServiceTypeOptions}
                value={
                  doctorServiceTypeOptions.find(
                    (o) => o.value === field.value
                  ) || null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="service"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="!space-y-1">
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <div className="relative">
                <TextFieldUI
                  {...field}
                  disabled={isPending}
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
      </form>
    </DialogUI>
  );
};
