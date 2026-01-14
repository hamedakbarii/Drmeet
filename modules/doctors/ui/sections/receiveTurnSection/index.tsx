"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { CenterStage } from "./centerStage";
import { DateTimeStage } from "./dateTimeStage";
import { ConfirmationStage } from "./confirmationStage";
import { StageStatus } from "../../components/stageStatus";

import {
  ReceiveTurnStage,
  ReceiveTurnStageLabel,
  AppointmentType,
  User,
} from "@/constants/enums";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useRouter } from "next/navigation";
import {
  createReserveTime,
  createReserveTimeBasedOnParsizTebShiftTimes,
} from "@/modules/doctors/services";
import { AccessControl } from "@/lib/accessControl";
import toast from "react-hot-toast";

interface ReceiveTurnSectionProps {
  doctor: IGetDoctorByIdResponse;
}

function getDefaultValues(useParsizTebShifts: boolean) {
  if (useParsizTebShifts) {
    return {
      centerDoctorShiftRangeId: 0,
      departmentId: 0,
      centerId: 0,
      requestTimes: [],
      requestDate: "",
      comment: "",
    };
  }

  return {
    shiftId: 0,
    timeId: 0,
    centerId: 0,
    service: null,
    departmentId: 0,
    bankId: 0,
    date: "",
    description: "",
  };
}

// TODO: Separate the Drmeet and ParsizTeb ReceiveTurn Form
export type FromType = z.infer<typeof ReceiveTurnSchema>;

export const ReceiveTurnSection = ({ doctor }: ReceiveTurnSectionProps) => {
  const { centerSettings, userInfo } = useAppLocalStorageStore((s) => s);
  const router = useRouter();
  const useParsizTebShifts =
    centerSettings?.appointmentType === AppointmentType.ParsizTeb || false;

  const form = useForm<FromType>({
    defaultValues: getDefaultValues(useParsizTebShifts),
    resolver: zodResolver(ReceiveTurnSchema),
  });

  const [stage, setStage] = useState<ReceiveTurnStage>(
    ReceiveTurnStage.Center_Stage
  );
  const [finished, setFinished] = useState(false);

  const renderStep = () => {
    switch (+stage) {
      case ReceiveTurnStage.Center_Stage:
        return (
          <CenterStage
            useParsizTebShifts={useParsizTebShifts}
            doctor={doctor}
            onNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
      case ReceiveTurnStage.DateTime_Stage: {
        const centerId = form.watch("centerId");
        const departmentId = form.watch("departmentId");
        return (
          <DateTimeStage
            useParsizTebShifts={useParsizTebShifts}
            doctorId={doctor.id}
            centerId={centerId}
            departmentId={departmentId}
            handleNext={() => setStage(ReceiveTurnStage.Confirmation_Stage)}
            handlePrevious={() => setStage(ReceiveTurnStage.Center_Stage)}
          />
        );
      }
      case ReceiveTurnStage.Confirmation_Stage:
        return (
          <ConfirmationStage
            useParsizTebShifts={useParsizTebShifts}
            doctorId={doctor.id}
            onComplete={() => setFinished(true)}
            handlePrevious={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
    }
  };

  const { onSubmit } = useAbortableCall(
    async (values: FromType, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!userInfo) return null;

      const doctorId = doctor.id;
      if (useParsizTebShifts && "centerDoctorShiftRangeId" in values) {
        const res = await createReserveTimeBasedOnParsizTebShiftTimes(
          {
            centerId: values.centerId,
            doctorId,
            patientId: userInfo.user.personalInfo.customId,
            centerDoctorShiftRangeId: values.centerDoctorShiftRangeId!,
            departmentId: values.departmentId ?? undefined,
            requestDate: values.requestDate!,
            requestTimes: values.requestTimes!,
            comment: !!values.comment ? values.comment : undefined,
          },
          { signal }
        );
        if (!res) return null;

        return res.message;
      }
      if ("shiftId" in values) {
        const res = await createReserveTime(
          {
            doctorShiftId: values.shiftId!,
            centerId: values.centerId!,
            doctorTimeId: values.timeId!,
            doctorId,
            patientId: userInfo.user.personalInfo.customId,
            date: values.date!,
            description: !!values.description ? values.description : undefined,
            serviceId: values.service?.id!,
            bankId: values.bankId!,
          },
          { signal }
        );
        if (!res) return;

        return res.message;
      }
    },
    (message) => {
      toast.success(message);
      setFinished(true);
      router.back();
    },
    (error) => console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error)
  );

  return (
    <div className="p-2 relative space-y-2">
      <h1 className="text-lg text-center text-gray-700 font-semibold">
        {ReceiveTurnStageLabel[stage || ReceiveTurnStage.Center_Stage]}
      </h1>
      <hr className="text-gray-300" />

      <StageStatus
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
