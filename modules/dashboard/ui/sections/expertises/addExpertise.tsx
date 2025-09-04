import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createExpertise } from "@/modules/dashboard/services";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useExpertisesCtx } from "../../context/expertises";

import { AddExpertiseSchema } from "@/constants/schemas";

interface AddExpertiseProps {
  onClose: () => void;
}

export const AddExpertise = ({ onClose }: AddExpertiseProps) => {
  const {
    handlers: { getExpertiseList },
  } = useExpertisesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddExpertiseSchema>>({
    defaultValues: {
      name: "",
    },
    resolver: zodResolver(AddExpertiseSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableSubmit(
    async (
      values: z.infer<typeof AddExpertiseSchema>,
      { signal }: { signal?: AbortSignal }
    ) => {
      const res = await createExpertise(
        {
          name: values.name,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      getExpertiseList();
      handleClose();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن تخصص" onClose={handleClose} maxWidth="xs">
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
