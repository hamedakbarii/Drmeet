"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { AccessControl } from "@/lib/accessControl";
// import { localStorageUtils } from "@/lib/utils/storage";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";

import { CenterStage } from "./centerStage";
import { DateTimeStage } from "./dateTimeStage";
import { ConfirmationStage } from "./confirmationStage";

import { ReceiveTurnStage, User } from "@/constants/enums";
import { DrMeetReceiveTurnSchema } from "@/constants/schemas";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DrMeetReceiveTurnProps {
  preservedCenterId: number;
  stage: ReceiveTurnStage;
  doctor: IGetDoctorByIdResponse;
  onStageChange: (newStage: ReceiveTurnStage) => void;
  onComplete: () => void;
  onCenterChange: (centerId: number) => void;
  isModal?: boolean;
}

export const initTariff = {
  id: 0,
  name: "",
  price: 0,
  payAble: 0,
};

const defaultValues = {
  shiftId: 0,
  timeId: 0,
  centerId: 0,
  tariff: initTariff,
  departmentId: 0,
  bankId: 0,
  date: "",
  description: "",
};
const callBackUrl = "/dashboard/reserved-times";

type IDefaultValues = typeof defaultValues;
export type FromType = z.infer<typeof DrMeetReceiveTurnSchema>;

export const DrMeetReceiveTurn = ({
  preservedCenterId,
  stage,
  doctor,
  onComplete,
  onStageChange,
  onCenterChange,
  isModal,
}: DrMeetReceiveTurnProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const confirm = useConfirm();

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FromType>({
    defaultValues: defaultValues,
    resolver: zodResolver(DrMeetReceiveTurnSchema),
  });

  const renderStep = () => {
    switch (+stage) {
      case ReceiveTurnStage.Center_Stage:
        return (
          <CenterStage
            doctor={doctor}
            onNext={() => onStageChange(ReceiveTurnStage.DateTime_Stage)}
            onCenterChange={onCenterChange}
            isModal={isModal}
          />
        );
      case ReceiveTurnStage.DateTime_Stage: {
        const centerId = form.watch("centerId");
        return (
          <DateTimeStage
            doctorId={doctor.id}
            centerId={centerId}
            onNext={() => onStageChange(ReceiveTurnStage.Confirmation_Stage)}
            onPrevious={() => onStageChange(ReceiveTurnStage.Center_Stage)}
            isModal={isModal}
          />
        );
      }
      case ReceiveTurnStage.Confirmation_Stage:
        return (
          <ConfirmationStage
            isModal={isModal}
            onPrevious={() => onStageChange(ReceiveTurnStage.DateTime_Stage)}
          />
        );
    }
  };

  const { onSubmit } = useAbortableCall(
    async (values: FromType, { signal }) => {
      setIsLoading(true);
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!userInfo) return null;

      const doctorId = doctor.id;

      const res = await createReserveTime(
        {
          doctorShiftId: values.shiftId,
          centerId: values.centerId,
          doctorTimeId: values.timeId,
          doctorId,
          patientId: userInfo.user.personalInfo.customId,
          date: values.date,
          description: !!values.description ? values.description : undefined,
          tariffId: values.tariff.id,
          bankId: values.bankId,
          redirectUrl: window.location.origin + callBackUrl,
        },
        { signal },
      );
      if (!res) return;

      setIsLoading(false);
      return { response: res.data };
    },
    async (result) => {
      if (!result) return;

      const { response } = result;

      if (!response) return;

      onComplete();
      router.replace(response.returnUrl || callBackUrl);
    },
    (error) =>
      console.log(
        "ERROR_IN_CREATING_DOCTOR_RESERVE_TIME_BASED_ON_DRMEET",
        error,
      ),
  );

  useEffect(() => {
    form.setValue("centerId", preservedCenterId);
  }, [preservedCenterId]);

  const submitWithConfirmation = form.handleSubmit(async (values) => {
    try {
      await confirm({
        description: `برای ثبت نهائی رزرو مبلغ ${values.tariff.payAble.toLocaleString(
          "fa-IR",
        )} باید پرداخت شود. ادامه میدهید؟`,
        submitLabel: "بله",
        cancelLabel: "خیر",
        canRollBack: true,
      });
    } catch {
      return;
    }

    await onSubmit(values);
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={submitWithConfirmation} className="h-full">
        {renderStep()}
      </form>
    </FormProvider>
  );
};
