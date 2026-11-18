"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTimeBasedOnParsizTebShiftTimes } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";

import { CenterStage } from "./centerStage";
import { DateTimeStage } from "./dateTimeStage";
import { ConfirmationStage } from "./confirmationStage";

import { DoctorServiceType, ReceiveTurnStage, User } from "@/constants/enums";
import { ParsizTebReceiveTurnSchema } from "@/constants/schemas";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { Box, CircularProgress } from "@mui/material";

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
  centerDoctorShiftRangeId: null,
  departmentId: 0,
  centerId: 0,
  requestTimes: [],
  requestDate: "",
  tariff: initTariff,
  bankId: 0,
  comment: "",
};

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
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const confirm = useConfirm();

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FromType>({
    defaultValues,
    resolver: zodResolver(ParsizTebReceiveTurnSchema),
  });

  const departmentId = form.watch("departmentId");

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
      setIsLoading(true);
      // console.log("loading", isLoading);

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
      const res = await createReserveTimeBasedOnParsizTebShiftTimes(
        {
          centerId: values.centerId,
          doctorId,
          patientId: userInfo.user.personalInfo.customId,
          ...(values.centerDoctorShiftRangeId != null
            ? { centerDoctorShiftRangeId: values.centerDoctorShiftRangeId }
            : {}),
          requestDate: values.requestDate!,
          requestTimes: values.requestTimes!,
          doctorServiceType: values.tariff.doctorServiceType,
          comment: !!values.comment ? values.comment : undefined,
          bankId: values.bankId,
          departmentId: values.departmentId,
          redirectUrl: window.location.origin + callBackUrl,
        },
        { signal },
      );
      setIsLoading(false);
      if (!res) return null;
      // console.log("loading", isLoading);

      return { response: res.data };
    },
    async (result) => {
      if (!result) return;

      const { response } = result;

      // console.log("--response:", response);

      if (!response) return;

      onComplete();
      router.replace(response[0] || callBackUrl);
    },
    (error) =>
      console.log(
        "ERROR_IN_CREATING_DOCTOR_RESERVE_TIME_BASED_ON_PARSIZ_TEB",
        error,
      ),
  );

  useEffect(() => {
    form.setValue("centerId", preservedCenterId);
  }, [preservedCenterId]);

  const submitWithConfirmation = form.handleSubmit(async (values) => {
    try {
      await confirm({
        description: ` برای ثبت نهائی رزرو مبلغ ${values.tariff.payAble.toLocaleString(
          "fa-IR",
        )} ريال به درگاه پرداخت هدایت میشوید. ادامه می دهید؟`,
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
    <>
      <FormProvider {...form}>
        <form onSubmit={submitWithConfirmation} className="h-full">
          {renderStep()}
        </form>
      </FormProvider>

      {isLoading && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              backgroundColor: "white",
              padding: 3,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <CircularProgress size={60} thickness={4} />
            <Box
              component="span"
              sx={{ color: "text.primary", fontWeight: "bold" }}
            >
              در حال ثبت نوبت...
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};
