"use client";

import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { AccessControl } from "@/lib/accessControl";
import { localStorageUtils } from "@/lib/utils/storage";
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
import { ReceiveTurnDataKey } from "@/constants/keys";

interface DrMeetReceiveTurnProps {
  preservedCenterId: number;
  stage: ReceiveTurnStage;
  doctor: IGetDoctorByIdResponse;
  onStageChange: (newStage: ReceiveTurnStage) => void;
  onComplete: () => void;
  onCenterChange: (centerId: number) => void;
}

export const initService = {
  id: 0,
  name: "",
  price: 0,
  payAble: 0,
};

const defaultValues = {
  shiftId: 0,
  timeId: 0,
  centerId: 0,
  service: initService,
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
}: DrMeetReceiveTurnProps) => {
  const storedFormData = localStorageUtils.getItem(ReceiveTurnDataKey) as
    | IDefaultValues
    | undefined;
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const confirm = useConfirm();

  const form = useForm<FromType>({
    defaultValues: storedFormData ?? defaultValues,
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
          />
        );
      }
      case ReceiveTurnStage.Confirmation_Stage:
        return (
          <ConfirmationStage
            onPrevious={() => onStageChange(ReceiveTurnStage.DateTime_Stage)}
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
          redirectUrl: window.location.origin + callBackUrl,
        },
        { signal }
      );
      if (!res) return;

      return { response: res.data, servicePrice: values.service.price };
    },
    async (result) => {
      if (!result) return;

      const { response, servicePrice } = result;

      if (!response) return;

      const { returnUrl } = response;

      onComplete();
      localStorageUtils.removeItem(ReceiveTurnDataKey);

      await confirm({
        description: `برای ثبت نهائی رزرو مبلغ ${servicePrice.toLocaleString(
          "fa-IR"
        )} باید پرداخت شود. ادامه میدهید؟`,
        submitLabel: "بله",
        cancelLabel: "خیر",
        canRollBack: true,
      })
        .then(() => router.replace(returnUrl))
        .catch(() => router.replace(callBackUrl));
    },
    (error) =>
      console.log(
        "ERROR_IN_CREATING_DOCTOR_RESERVE_TIME_BASED_ON_DRMEET",
        error
      )
  );

  useEffect(() => {
    if (storedFormData) return;
    form.setValue("centerId", preservedCenterId);
  }, [preservedCenterId]);

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="h-full">
        {renderStep()}
      </form>
    </FormProvider>
  );
};
