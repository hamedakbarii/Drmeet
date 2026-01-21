"use client";

import { z } from "zod";
import toast from "react-hot-toast";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { editCenterDepartmentName } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { SubmitButtons } from "@/common/ui/submitButtons";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";

import { User } from "@/constants/enums";
import { AddCenterDepartmentSchema } from "@/constants/schemas";

interface EditCenterDepartmentProps {
  defaultValue: string;
  onClose: () => void;
}

type IForm = z.infer<typeof AddCenterDepartmentSchema>;

export const EditCenterDepartment = ({
  defaultValue,
  onClose,
}: EditCenterDepartmentProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { selectedDepartment },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<IForm>({
    defaultValues: {
      title: defaultValue,
    },
    resolver: zodResolver(AddCenterDepartmentSchema),
  });

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId || !selectedDepartment) return null;

      const { centerId } = workPlace;
      const res = await editCenterDepartmentName(
        {
          name: values.title,
          departmentId: selectedDepartment.id,
          centerId,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      toast.success(message);

      await getCenterDepartmentsList();
      handleClose();
    }
  );

  return (
    <DialogUI open title="ویرایش بخش" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)} className="h-full relative pb-14">
        <div className="!space-y-1">
          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isPending}
                autoFocus
                label="عنوان"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="title"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2 mt-5">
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
