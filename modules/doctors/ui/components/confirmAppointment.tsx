import { FieldValues, SubmitHandler, useFormContext } from "react-hook-form";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";

interface ConfirmAppointmentProps {
  isPending: boolean;
  onSubmit: SubmitHandler<FieldValues>;
}

export const ConfirmAppointment = ({
  isPending,
  onSubmit,
}: ConfirmAppointmentProps) => {
  const { handleSubmit } = useFormContext();

  return (
    <div>
      <ButtonUI
        type="submit"
        onClick={() => handleSubmit(onSubmit)}
        disabled={isPending}
        className="!w-full lg:!w-fit !shadow-none disabled:!bg-gray-200 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
      >
        {isPending ? <ICONS.Loader className="size-5 animate-spin" /> : "ثبت"}{" "}
      </ButtonUI>
    </div>
  );
};
