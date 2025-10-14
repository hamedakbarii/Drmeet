import { useState, useTransition } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { reserveAppointment } from "../../services";

import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { StageSelection } from "./stageSelection";
import { CenterSelection } from "./centerSelection";
import { TimeSelection } from "./timeSelection";

import { ReserveAppointmentSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";
import { ICustomAutoCompleteMultipleOptions } from "@/common/ui/autocompleteMultipleUI";
import { ICONS } from "@/constants/icons";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";

interface AppointmentModalProps {
  doctor: {
    id:number;
    name: string;
    centers: IGetDoctorByIdResponse["centers"];
  };
  onClose: () => void;
}

export const AppointmentModal = ({
  doctor,
  onClose,
}: AppointmentModalProps) => {
  const form = useForm<z.infer<typeof ReserveAppointmentSchema>>({
    defaultValues: {
      center: undefined as
        | ICustomAutoCompleteOptions<string, number>
        | undefined,
      department: undefined as
        | ICustomAutoCompleteOptions<string, number>
        | undefined,
      date: undefined as ICustomAutoCompleteOptions<string, string> | undefined,
      times: undefined as ICustomAutoCompleteMultipleOptions[] | undefined,
    },
    resolver: zodResolver(ReserveAppointmentSchema),
    mode: "all",
  });
  const [isPending, startTransition] = useTransition();
  const controller = new AbortController();

  const [stage, setStage] = useState<ReceiveTurnStage>(
    ReceiveTurnStage.Center_Stage
  );

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const onSubmit = async (values: z.infer<typeof ReserveAppointmentSchema>) => {
    try {
      startTransition(async () => {
        const res = await reserveAppointment(
          {
            doctorId: doctor.id,
            centerId: +values.center.value,
            dateId: +values.date.value,
            departmentId: values.department.value,
            timeIds: values.times.map((t) => +t.value),
          },
          {
            signal: controller.signal,
          }
        );
        if (!res) return;
        const { message } = res;

        toast.success(message);
        handleClose();
      });
    } catch (error) {
      console.log("ERROR_IN_RESERVE_APPOINTMENT", error);
    }
  };

  const renderStage = () => {
    switch (stage) {
      case ReceiveTurnStage.Center_Stage:
        return (
          <CenterSelection
            centers={doctor.centers}
            goNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
      case ReceiveTurnStage.DateTime_Stage:
        return (
          <TimeSelection
            doctorId={doctor.id}
            goNext={() => setStage(ReceiveTurnStage.Confirmation_Stage)}
            goPrevious={() => setStage(ReceiveTurnStage.Center_Stage)}
          />
        );
      case ReceiveTurnStage.Confirmation_Stage:
        return (
          <ButtonUI
            type="submit"
            onClick={() => form.handleSubmit(onSubmit)()}
            disabled={isPending}
            className="!w-full lg:!w-fit !shadow-none disabled:!bg-gray-200 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
          >
            {isPending ? (
              <ICONS.Loader className="size-5 animate-spin" />
            ) : (
              "ثبت"
            )}
          </ButtonUI>
        );
    }
  };

  return (
    <DialogUI
      title={`ثبت نوبت برای دکتر ${doctor.name}`}
      open
      onClose={onClose}
      maxWidth="sm"
    >
      <div className="min-h-72">
        <FormProvider {...form}>
          <StageSelection stage={stage} />
          <form onSubmit={form.handleSubmit(onSubmit)}>{renderStage()}</form>
        </FormProvider>
      </div>
    </DialogUI>
  );
};
