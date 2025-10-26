import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import {
  getAvailableServicesSelectList,
  getCenterDoctors,
} from "@/common/services";
import { editDoctorConsultation } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useConsultationsCtx } from "../../context/consultations";

import { AddConsultationSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import {
  ConsultationType,
  ConsultationTypeLabel,
} from "@/constants/enums/consulationType";
import { User } from "@/constants/enums/user";

interface EditConsultationProps {
  onClose: () => void;
}

const consultationOptions = Object.entries(ConsultationType)
  .filter(([key, value]) => typeof value === "number")
  .map(([key, value]) => ({
    label: ConsultationTypeLabel[value as ConsultationType],
    value: value as ConsultationType,
  }));

export const EditConsultation = ({ onClose }: EditConsultationProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { consultation },
    handlers: { getConsultationList },
  } = useConsultationsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddConsultationSchema>>({
    defaultValues: {
      doctor: consultation?.doctorId || 0,
      consultationType: consultation?.consultationType || ConsultationType.Text,
      percentagePayment: consultation?.percentagePayment || 0,
      price: consultation?.price || 0,
      servicesAvailable: consultation?.servicesAvailableId || 0,
    },
    resolver: zodResolver(AddConsultationSchema),
  });

  const [doctorsListOptions, setDoctorsListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [servicesListOptions, setServicesListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddConsultationSchema>, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !workPlace.departmentId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      ) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return null;
      }

      if (!consultation) return;

      const { centerId } = workPlace;
      const res = await editDoctorConsultation(
        {
          id: consultation.id,
          centerId,
          doctorId: values.doctor,
          consultationType: values.consultationType,
          percentagePayment: values.percentagePayment,
          price: values.price,
          servicesAvailableId: values.servicesAvailable,
        },
        { signal }
      );

      if (!res) return null;

      const { message } = res;
      return message;
    },
    async (message) => {
      toast.success(message);

      await getConsultationList();
      handleClose();
    },
    (error) => console.log("ERROR_IN_ADD_CONSULTATION_FORM", error)
  );

  const loadDoctorsList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return;
      }

      const { centerId } = workPlace;

      const data = await getCenterDoctors(
        {
          CenterId: centerId,
          Title: params.searchedValue,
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
      }));
      setDoctorsListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options]
      );

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
    }
  };

  const loadServicesList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getAvailableServicesSelectList(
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

      const { list } = data;
      const newOptions = list.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setServicesListOptions((prev) =>
        params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
      );

      return data;
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    }
  };

  return (
    <DialogUI open title="ویرایش مشاوره" onClose={handleClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="space-y-2">
          <Controller
            control={control}
            name="doctor"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                label="پزشک"
                value={
                  doctorsListOptions.find((s) => s.value === field.value) ||
                  null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                selectOption={doctorsListOptions}
                onLoadMore={loadDoctorsList}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="doctor"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="servicesAvailable"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                label="خدمت"
                value={
                  servicesListOptions.find((s) => s.value === field.value) ||
                  null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                selectOption={servicesListOptions}
                onLoadMore={loadServicesList}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="servicesAvailable"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="consultationType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                label="نوع مشاوره"
                selectOption={consultationOptions}
                value={
                  consultationOptions.find((s) => s.value === field.value) ||
                  null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="consultationType"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="price"
            render={({ field }) => (
              <CurrencyTextFieldUI
                {...field}
                label="مبلغ"
                disabled={isPending}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="price"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="percentagePayment"
            render={({ field }) => (
              <CurrencyTextFieldUI
                {...field}
                label="درصد پرداخت"
                disabled={isPending}
                unit="%"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="percentagePayment"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3 sm:col-span-2">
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
