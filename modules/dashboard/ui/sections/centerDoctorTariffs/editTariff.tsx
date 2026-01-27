import { useState } from "react";
import { useParams } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { getAvailableServicesSelectList } from "@/common/services";
import { editDoctorTariff } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCenterDoctorTariffsCtx } from "../../context/centerDoctorTariffs";

import { AddDoctorServiceSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { DoctorServiceType, DoctorServiceTypeLabel } from "@/constants/enums";
import { User } from "@/constants/enums";

interface EditTariffProps {
  onClose: () => void;
}

const doctorServiceTypeOptions = Object.entries(DoctorServiceType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: DoctorServiceTypeLabel[value as DoctorServiceType],
    value: value as DoctorServiceType,
  }));

export const EditTariff = ({ onClose }: EditTariffProps) => {
  const params = useParams<{ doctorId: string }>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { tariff },
    handlers: { getTariffs },
  } = useCenterDoctorTariffsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddDoctorServiceSchema>>({
    defaultValues: {
      percentagePayment: tariff?.percentagePayment || 0,
      price: tariff?.price || 0,
      service: tariff?.serviceId || 0,
      doctorServiceType: tariff?.doctorServiceType || DoctorServiceType.Others,
    },
    resolver: zodResolver(AddDoctorServiceSchema),
  });

  const [servicesListOptions, setServicesListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddDoctorServiceSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId || !tariff) return null;

      const { centerId } = workPlace;
      const res = await editDoctorTariff(
        {
          id: tariff.id,
          centerId,
          doctorId: +params.doctorId,
          percentagePayment: values.percentagePayment,
          price: values.price,
          servicesAvailableId: values.service,
          doctorServiceType: values.doctorServiceType,
        },
        { signal }
      );

      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (!message) return;

      toast.success(message);
      await getTariffs();
      handleClose();
    },
    (error) => console.log("ERROR_IN_ADD_CONSULTATION_FORM", error)
  );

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
    <DialogUI open title="ویرایش تعرفه" onClose={handleClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="space-y-2">
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                label="خدمت"
                value={
                  servicesListOptions.find((s) => s.value === field.value) ??
                  (tariff
                    ? {
                        label: tariff.serviceName || "",
                        value: tariff.serviceId,
                      }
                    : null)
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                selectOption={servicesListOptions}
                onLoadMore={loadServicesList}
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
        <div className="space-y-2">
          <Controller
            control={control}
            name="doctorServiceType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                label="نوع خدمت"
                selectOption={doctorServiceTypeOptions}
                value={
                  doctorServiceTypeOptions.find(
                    (s) => s.value === field.value
                  ) || null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="doctorServiceType"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3 sm:col-span-2">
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
