import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createDoctorTariff } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { getAvailableServicesSelectList } from "@/common/services";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { AddDoctorTariffSchema } from "@/constants/schemas";
import { ISelectListParams } from "@/constants/types";
import { DoctorServiceType, User } from "@/constants/enums";

interface AddTariffByDoctorProps {
  onClose: () => void;
}

export const AddTariffByDoctor = ({ onClose }: AddTariffByDoctorProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<Omit<z.infer<typeof AddDoctorTariffSchema>, "doctorId">>({
    defaultValues: {
      servicesAvailableId: 0,
      price: 0,
      percentagePayment: 0,
    },
    resolver: zodResolver(
      AddDoctorTariffSchema.omit({
        doctorId: true,
      })
    ),
  });

  const [isFetching, setIsFetching] = useState(false);
  const [centersListOptions, setCentersListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (
      values: Omit<z.infer<typeof AddDoctorTariffSchema>, "doctorId">,
      { signal }
    ) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Doctor))
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      const res = await createDoctorTariff(
        {
          doctorId: userInfo.user.personalInfo.customId,
          servicesAvailableId: values.servicesAvailableId,
          percentagePayment: +values.percentagePayment,
          price: +values.price,
          doctorServiceType: DoctorServiceType.Others,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getTariffs();
      handleClose();
    },
    (error) => console.log(error)
  );

  // TODO: Add onLoadMore
  const getServices = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      setIsFetching(true);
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
      setCentersListOptions((prev) =>
        params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
      );

      return data;
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    } finally {
      setIsFetching(false);
    }
  };

  if (!userInfo) return null;

  return (
    <DialogUI open title="افزودن تعرفه" onClose={handleClose} maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="!space-y-1">
            <Controller
              control={control}
              name="servicesAvailableId"
              render={({ field }) => (
                <AutocompleteCustom
                  disabled={isFetching || isPending}
                  label="خدمت"
                  selectOption={centersListOptions}
                  onLoadMore={getServices}
                  value={
                    centersListOptions.find((o) => o.value === field.value) ||
                    null
                  }
                  onChange={(o) => field.onChange(o ? o.value : "")}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="servicesAvailableId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="!space-y-1">
            <Controller
              control={control}
              name="price"
              render={({ field }) => (
                <CurrencyTextFieldUI
                  {...field}
                  disabled={isFetching || isPending}
                  label="مبلغ"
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
          <div className="!space-y-1">
            <Controller
              control={control}
              name="percentagePayment"
              render={({ field }) => (
                <CurrencyTextFieldUI
                  {...field}
                  disabled={isFetching || isPending}
                  label="درصد پرداخت"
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
        </div>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
