import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel } from "@mui/material";
import toast from "react-hot-toast";

import { createAvailableService } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { AddCenterServiceByAdminSchema } from "@/constants/schemas";
import { Status } from "@/constants/enums/status";

interface AddServiceByAdminProps {
  onClose: () => void;
}

export const AddServiceByAdmin = ({ onClose }: AddServiceByAdminProps) => {
  const {
    handlers: { getServicesByAdmin },
  } = useAvailableServicesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddCenterServiceByAdminSchema>>({
    defaultValues: {
      name: "",
      status: Status.Active,
    },
    resolver: zodResolver(AddCenterServiceByAdminSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (
      values: z.infer<typeof AddCenterServiceByAdminSchema>,
      { signal }
    ) => {
      const res = await createAvailableService(
        {
          name: values.name,
          status: !!values.status,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);

      getServicesByAdmin();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن خدمت" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <Controller
            control={control}
            name="name"
            render={({ field }) => <TextFieldUI {...field} label="عنوان" />}
          />
          <ErrorMessage
            errors={errors}
            name="name"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <FormControlLabel
                label={`وضعیت خدمت (${
                  field.value === Status.Active ? "فعال" : "غیرفعال"
                })`}
                control={
                  <Checkbox
                    {...field}
                    size="small"
                    color="secondary"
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
