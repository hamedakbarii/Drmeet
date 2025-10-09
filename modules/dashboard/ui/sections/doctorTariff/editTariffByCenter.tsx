import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { numberCheck } from "@/lib/numberCheck";
import {
  editDoctorTariff,
  getAvailableServices,
} from "@/modules/dashboard/services";
import { getDoctorsSelectList } from "@/modules/doctors/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { AddDoctorTariffSchema } from "@/constants/schemas";
import { ISelectListParams } from "@/constants/types";
import { User } from "@/constants/enums/user";

interface EditTariffByCenterProps {
  onClose: () => void;
}

export const EditTariffByCenter = ({ onClose }: EditTariffByCenterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { doctorTariff, selectedDoctorTariff },
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddDoctorTariffSchema>>({
    defaultValues: {
      doctorId: doctorTariff?.doctorId || "",
      servicesAvailableId: doctorTariff?.serviceId || "",
      price: doctorTariff?.price.toString() || "",
      percentagePayment: doctorTariff?.percentagePayment || 0,
    },
    resolver: zodResolver(AddDoctorTariffSchema),
  });

  const [isFetching, setIsFetching] = useState(false);
  const [doctorsListOptions, setDoctorsListOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [servicesListOptions, setServicesListOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddDoctorTariffSchema>, { signal }) => {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
      if (!doctorTariff) return;

      const res = await editDoctorTariff(
        {
          id: doctorTariff.id,
          centerId: userInfo.user.id,
          doctorId: values.doctorId,
          servicesAvailableId: values.servicesAvailableId,
          percentagePayment: values.percentagePayment,
          price: +values.price,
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

  const getDoctorsList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      setIsFetching(true);
      const res = await getDoctorsSelectList(
        {
          Q: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        { signal }
      );
      if (!res || !res.data) return;

      const { list } = res.data;

      const options = list.map((item) => ({
        label: item.fullName,
        value: item.id,
      }));
      setDoctorsListOptions(options);

      return res.data;
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    } finally {
      setIsFetching(false);
    }
  };

  // TODO: Add onLoadMore
  const getServices = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      setIsFetching(true);
      const data = await getAvailableServices(
        {
          Title: params.searchedValue,
          Status: true,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        { signal }
      );
      if (!data) return;

      const { list } = data;
      const options = list.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setServicesListOptions(options);

      return data;
    } catch (error) {
      console.log("ERROR_IN_SEARCHING_FOR_DOCTOR", error);
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <DialogUI open title="ویرایش تعرفه" onClose={handleClose} maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="space-y-1">
            <Controller
              control={control}
              name="doctorId"
              render={({ field }) => (
                <AutocompleteCustom
                  disabled={isFetching || isPending}
                  label="پزشک"
                  selectOption={doctorsListOptions}
                  value={
                    doctorsListOptions.find((o) => o.value === field.value) || {
                      label: selectedDoctorTariff!.doctorName,
                      value: doctorTariff!.doctorId,
                    }
                  }
                  onChange={(o) => field.onChange(o ? o.value : "")}
                  onLoadMore={getDoctorsList}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="doctorId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1">
            <Controller
              control={control}
              name="servicesAvailableId"
              render={({ field }) => (
                <AutocompleteCustom
                  disabled={isFetching || isPending}
                  label="خدمت"
                  selectOption={servicesListOptions}
                  value={
                    servicesListOptions.find(
                      (o) => o.value === field.value
                    ) || {
                      label: selectedDoctorTariff!.serviceName,
                      value: doctorTariff!.serviceId,
                    }
                  }
                  onChange={(o) => field.onChange(o ? o.value : "")}
                  onLoadMore={getServices}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="servicesAvailableId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </div>
          <div className="space-y-1">
            <Controller
              control={control}
              name="price"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  disabled={isFetching || isPending}
                  label="مبلغ"
                  onChange={(v) => numberCheck(v, field.onChange)}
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
          <div className="space-y-1">
            <Controller
              control={control}
              name="percentagePayment"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  disabled={isFetching || isPending}
                  label="درصد پرداخت"
                  onChange={(v) =>
                    numberCheck(v, (v) => field.onChange(+v), true)
                  }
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
        </div>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
