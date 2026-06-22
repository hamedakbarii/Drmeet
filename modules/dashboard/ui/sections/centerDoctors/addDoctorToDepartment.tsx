import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import {
  addDoctorToCenter,
  getCenterDepartments,
} from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useCenterDoctorsCtx } from "../../context/centerDoctors";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { EditDoctorToCenterSchema } from "@/constants/schemas";
import { ISelectListParams } from "@/constants/types";
import { User } from "@/constants/enums";

interface AddDoctorToDepartmentProps {
  doctorId: number;
  doctorName: string;
  onClose: () => void;
}

export const AddDoctorToDepartment = ({
  doctorId,
  doctorName,
  onClose,
}: AddDoctorToDepartmentProps) => {

  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const {
    handlers: { getCenterDoctorsList },
  } = useCenterDoctorsCtx();
  
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof EditDoctorToCenterSchema>>({
    defaultValues: {
      departmentId: 0,
    },
    resolver: zodResolver(EditDoctorToCenterSchema),
  });

  const [departmentListOptions, setDepartmentListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditDoctorToCenterSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;
      const { centerId } = workPlace;

      const res = await addDoctorToCenter(
        {
          centerId,
          doctorId,
          departmanId: values.departmentId,
        },
        { signal }
      );
      if (!res) return;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getCenterDoctorsList();
      handleClose();
    },
    (error) => console.log(error)
  );

  // TODO: use the selectList API
  const getDepartments = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return;
      }

      if (!workPlace || !workPlace.centerId) return;

      const { centerId } = workPlace;

      const data = await getCenterDepartments(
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
        label: d.name,
        value: d.id,
      }));
      setDepartmentListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options]
      );
      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DEPARTMENTS", error);
    }
  };

  return (
    <DialogUI
      open
      title="افزودن پزشک به بخش"
      onClose={handleClose}
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <AutocompleteCustom
            disabled
            label="پزشک"
            selectOption={[]}
            value={{ label: doctorName, value: doctorId }}
          />
          <div className="!space-y-1">
            <Controller
              control={control}
              name="departmentId"
              render={({ field }) => (
                <AutocompleteCustom
                  disabled={isPending}
                  label="بخش"
                  selectOption={departmentListOptions}
                  onLoadMore={getDepartments}
                  value={
                    departmentListOptions.find(
                      (o) => o.value === field.value
                    ) || null
                  }
                  onChange={(o) => field.onChange(o ? o.value : "")}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="departmentId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
