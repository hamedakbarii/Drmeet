"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { createReserveTime } from "@/modules/doctors/services";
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
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface ReceiveTurnSectionProps {
  doctor: IGetDoctorByIdResponse;
  stage?: ReceiveTurnStage;
}

export const ReceiveTurnSection = ({
  doctor,
  stage,
}: ReceiveTurnSectionProps) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const router = useRouter();
  const form = useForm<z.infer<typeof ReceiveTurnSchema>>({
    defaultValues: {
      shiftId: "",
      centerId: "",
      description: null,
    },
    resolver: zodResolver(ReceiveTurnSchema),
  });

  const renderStep = () => {
    if (!stage) return <CenterStage doctor={doctor} />;

    switch (+stage) {
      case ReceiveTurnStage.Center_Stage:
        return <CenterStage doctor={doctor} />;
      case ReceiveTurnStage.DateTime_Stage:
        return <DateTimeStage doctorId={doctor.id} />;
      case ReceiveTurnStage.Confirmation_Stage:
        return <ConfirmationStage />;
    }
  };

  const onSubmit = async (values: z.infer<typeof ReceiveTurnSchema>) => {
    try {
      if (!user) return;

      const res = await createReserveTime({
        doctorShiftId: values.shiftId,
        centerId: values.centerId,
        doctorTimeId: values.timeId,
        patientId: user.personalInfo.id,
        description: values.description ?? undefined,
      });
      if (!res) return;

      const { message } = res;

      toast.success(message);
      router.replace(`/doctor/${doctor.id}`);
    } catch (error) {
      console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
    }
  };

  return (
    <div className="p-2 space-y-2 h-5/6">
      <h1 className="text-lg text-center text-gray-700 font-semibold">
        {ReceiveTurnStageLabel[stage || ReceiveTurnStage.Center_Stage]}
      </h1>
      <hr className="text-gray-300" />

      <StageSelection stage={+(stage || ReceiveTurnStage.Center_Stage)} />

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="h-full">
          {renderStep()}
        </form>
      </FormProvider>
    </div>
  );
};
