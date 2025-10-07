"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { createReserveTime } from "@/modules/doctors/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { CenterStage } from "./centerStage";
import { DateTimeStage } from "./dateTimeStage";
import { ConfirmationStage } from "./confirmationStage";

import {
  ReceiveTurnStage,
  ReceiveTurnStageLabel,
} from "@/constants/enums/receiveTurnSteps";
import { StageSelection } from "../../components/stageSelection";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { useState } from "react";
import { User } from "@/constants/enums/user";

interface ReceiveTurnSectionProps {
  doctor: IGetDoctorByIdResponse;
}

export const ReceiveTurnSection = ({ doctor }: ReceiveTurnSectionProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const form = useForm<z.infer<typeof ReceiveTurnSchema>>({
    defaultValues: {
      shiftId: "",
      centerId: "",
      date: "",
      description: null,
    },
    resolver: zodResolver(ReceiveTurnSchema),
  });

  const [stage, setStage] = useState<ReceiveTurnStage>(
    ReceiveTurnStage.Center_Stage
  );
  const [finished, setFinished] = useState(false);

  const renderStep = () => {
    if (!stage)
      return (
        <CenterStage
          doctor={doctor}
          handleNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
        />
      );

    switch (+stage) {
      case ReceiveTurnStage.Center_Stage:
        return (
          <CenterStage
            doctor={doctor}
            handleNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
      case ReceiveTurnStage.DateTime_Stage: {
        const centerId = form.watch("centerId") as string;
        return (
          <DateTimeStage
            doctorId={doctor.id}
            centerId={centerId}
            handleNext={() => setStage(ReceiveTurnStage.Confirmation_Stage)}
            handlePrevious={() => setStage(ReceiveTurnStage.Center_Stage)}
          />
        );
      }
      case ReceiveTurnStage.Confirmation_Stage:
        return (
          <ConfirmationStage
            onComplete={() => setFinished(true)}
            handlePrevious={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
    }
  };

  const { onSubmit } = useAbortableCall(
    async (values: z.infer<typeof ReceiveTurnSchema>, { signal }) => {
      if (!userInfo || userInfo.userType !== User.Patient) return;

      const res = await createReserveTime(
        {
          doctorShiftId: values.shiftId,
          centerId: values.centerId,
          doctorTimeId: values.timeId,
          patientId: userInfo.user.personalInfo.id.toString(),
          date: values.date,
          description: values.description ?? undefined,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      setFinished(true);
      if (typeof message === "string") toast.success(message);

      router.replace(`/doctor/${doctor.id}`);
    },
    (error) => console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error)
  );

  return (
    <div className="p-2 relative space-y-2">
      <h1 className="text-lg text-center text-gray-700 font-semibold">
        {ReceiveTurnStageLabel[stage || ReceiveTurnStage.Center_Stage]}
      </h1>
      <hr className="text-gray-300" />

      <StageSelection
        stage={+(stage || ReceiveTurnStage.Center_Stage)}
        finished={finished}
      />

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="h-full">
          {renderStep()}
        </form>
      </FormProvider>
    </div>
  );
};
