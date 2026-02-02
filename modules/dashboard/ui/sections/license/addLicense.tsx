import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel } from "@mui/material";
import toast from "react-hot-toast";

import { createLicense } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";

import { useLicenseCtx } from "../../context/license";

import { AddLicenseSchema } from "@/constants/schemas";
import { Status } from "@/constants/enums";

interface AddLicenseProps {
  onClose: () => void;
}

type IForm = z.infer<typeof AddLicenseSchema>;

export const AddLicense = ({ onClose }: AddLicenseProps) => {
  const {
    handlers: { getLicensesList },
  } = useLicenseCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<IForm>({
    defaultValues: {
      name: "",
      status: Status.Active,
    },
    resolver: zodResolver(AddLicenseSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  console.log(errors);

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const res = await createLicense(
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

      getLicensesList();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن لایسنس" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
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
                    onChange={(_, c) =>
                      field.onChange(c ? Status.Active : Status.DeActive)
                    }
                  />
                }
              />
            )}
          />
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
