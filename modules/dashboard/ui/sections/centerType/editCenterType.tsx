import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel } from "@mui/material";
import toast from "react-hot-toast";

import { editCenterType } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useCenterTypesCtx } from "../../context/centerType";

import { AddCenterTypeSchema } from "@/constants/schemas";
import { Status, User } from "@/constants/enums";
import {
  centerOwnershipTypeOptions,
  CenterOwnershipTypes,
} from "@/constants/enums";

interface EditCenterTypeProps {
  onClose: () => void;
}

export const EditCenterType = ({ onClose }: EditCenterTypeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { centerActivityType },
    handlers: { getCenterAcitivyTypeList },
  } = useCenterTypesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddCenterTypeSchema>>({
    defaultValues: {
      name: centerActivityType?.name || "",
      centerType: centerActivityType?.centerType || CenterOwnershipTypes.Clinic,
      status: centerActivityType?.status ? Status.Active : Status.DeActive,
    },
    resolver: zodResolver(AddCenterTypeSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddCenterTypeSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!centerActivityType) return;

      const res = await editCenterType(
        {
          id: centerActivityType.id,
          name: values.name,
          centerType: values.centerType,
          status: !!values.status,
        },
        { signal }
      );
      if (!res) return;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getCenterAcitivyTypeList();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="ویرایش نوع مرکز" onClose={handleClose} maxWidth="xs">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
      >
        <div className="!space-y-1">
          <Controller
            control={control}
            name="name"
            render={({ field }) => <TextFieldUI {...field} label="عنوان" />}
          />
          <ErrorMessage
            errors={errors}
            name="name"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="!space-y-1">
          <Controller
            control={control}
            name="centerType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                fullWidth
                selectOption={centerOwnershipTypeOptions}
                value={
                  centerOwnershipTypeOptions.find(
                    (o) => o.value === field.value
                  ) || null
                }
                onChange={(o) => {
                  if (!o) return field.onChange(CenterOwnershipTypes.Clinic);

                  return field.onChange(o.value);
                }}
                label="نوع مالکیت"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="centerType"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="!space-y-1">
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <FormControlLabel
                label={`وضعیت (${
                  field.value === Status.Active ? "فعال" : "غیرفعال"
                })`}
                control={
                  <Checkbox
                    {...field}
                    size="small"
                    color="primary"
                    checked={field.value === Status.Active}
                    onClick={() =>
                      field.onChange(
                        !!field.value ? Status.DeActive : Status.Active
                      )
                    }
                  />
                }
              />
            )}
          />
        </div>
        <div className="col-span-2 sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
