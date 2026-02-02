"use client";

import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { localStorageUtils } from "@/lib/utils/storage";
import { createReserveTimeBasedOnParsizTebShiftTimes } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";

import { CenterStage } from "./centerStage";
import { DateTimeStage } from "./dateTimeStage";
import { ConfirmationStage } from "./confirmationStage";

import { DoctorServiceType, ReceiveTurnStage, User } from "@/constants/enums";
import { ParsizTebReceiveTurnSchema } from "@/constants/schemas";
import { ReceiveTurnDataKey } from "@/constants/keys";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface ParsizTebReceiveTurnProps {
  preservedCenterId: number;
  stage: ReceiveTurnStage;
  doctor: IGetDoctorByIdResponse;
  onStageChange: (newStage: ReceiveTurnStage) => void;
  onComplete: () => void;
  onCenterChange: (centerId: number) => void;
}

export const initTariff = {
  id: 0,
  name: "",
  price: 0,
  doctorServiceType: DoctorServiceType.Others,
  payAble: 0,
};

const defaultValues = {
  centerDoctorShiftRangeId: 0,
  departmentId: 0,
  centerId: 0,
  requestTimes: [],
  requestDate: "",
  service: initTariff,
  bankId: 0,
  comment: "",
};

type IDefaultValues = typeof defaultValues;

export type FromType = z.infer<typeof ParsizTebReceiveTurnSchema>;

const callBackUrl = "/dashboard/reserved-times";

export const ParsizTebReceiveTurn = ({
  preservedCenterId,
  stage,
  doctor,
  onComplete,
  onStageChange,
  onCenterChange,
}: ParsizTebReceiveTurnProps) => {
  const storedFormData = localStorageUtils.getItem(ReceiveTurnDataKey) as
    | IDefaultValues
    | undefined;
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const confirm = useConfirm();

  const form = useForm<FromType>({
    defaultValues: storedFormData ?? defaultValues,
    resolver: zodResolver(ParsizTebReceiveTurnSchema),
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
        const departmentId = form.watch("departmentId");
        return (
          <DateTimeStage
            doctorId={doctor.id}
            centerId={centerId}
            departmentId={departmentId}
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
      const res = await createReserveTimeBasedOnParsizTebShiftTimes(
        {
          centerId: values.centerId,
          doctorId,
          patientId: userInfo.user.personalInfo.customId,
          centerDoctorShiftRangeId: values.centerDoctorShiftRangeId!,
          departmentId: values.departmentId ?? undefined,
          requestDate: values.requestDate!,
          requestTimes: values.requestTimes!,
          doctorServiceType: values.tariff.doctorServiceType,
          comment: !!values.comment ? values.comment : undefined,
          bankId: values.bankId,
          redirectUrl: window.location.origin + callBackUrl,
        },
        { signal }
      );
      if (!res) return null;

      return { response: res.data, payAble: values.tariff.payAble };
    },
    async (result) => {
      if (!result) return;

      const { response, payAble } = result;

      if (!response) return;

      const { returnUrl } = response;

      onComplete();
      localStorageUtils.removeItem(ReceiveTurnDataKey);

      await confirm({
        description: `برای ثبت نهائی رزرو مبلغ ${payAble.toLocaleString(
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
        "ERROR_IN_CREATING_DOCTOR_RESERVE_TIME_BASED_ON_PARSIZ_TEB",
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
