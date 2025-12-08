"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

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
import { AppointmentType } from "@/constants/enums/appointmentType";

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
    serviceId: 0,
    departmentId: 0,
    date: "",
    description: "",
  };
}

type FromType = z.infer<typeof ReceiveTurnSchema>;

export const ReceiveTurnSection = ({ doctor }: ReceiveTurnSectionProps) => {
  const centerSettings = useAppLocalStorageStore((s) => s.centerSettings);
  const useParsizTebShifts =
    centerSettings?.appointmentType === AppointmentType.ParsizTeb || true;

  const form = useForm<FromType>({
    defaultValues: getDefaultValues(useParsizTebShifts),
    resolver: zodResolver(ReceiveTurnSchema),
  });

  const [stage, setStage] = useState<ReceiveTurnStage>(
    ReceiveTurnStage.Center_Stage
  );
  const [finished, setFinished] = useState(false);

  const renderStep = () => {
    // if (!workPlace || !workPlace.userType) return null;

    // const { userType } = workPlace;

    // if (!stage) {
    //   switch (userType) {
    //     case User.Center:
    //       return (
    //         <PatientSelectionStage
    //           handleNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
    //         />
    //       );
    //     case User.Patient:
    //       return (
    //         <CenterStage
    //           doctor={doctor}
    //           handleNext={() => setStage(ReceiveTurnStage.DateTime_Stage)}
    //         />
    //       );
    //   }
    // }

    switch (+stage) {
      case ReceiveTurnStage.Center_Stage:
        return (
          <CenterStage
            // TODO: Should read from centerSettings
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
            // TODO: Should read from centerSettings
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
            // TODO: Should read from centerSettings
            useParsizTebShifts={useParsizTebShifts}
            doctorId={doctor.id}
            onComplete={() => setFinished(true)}
            handlePrevious={() => setStage(ReceiveTurnStage.DateTime_Stage)}
          />
        );
    }
  };

  // const { onSubmit } = useAbortableCall(
  //   async (values: z.infer<typeof ReceiveTurnSchema>, { signal }) => {
  //     if (!workPlace || !workPlace.userType || !workPlace.centerId || !userInfo)
  //       return;

  //     let body: ICreateReserveTimeBody | null = null;
  //     const { userType, centerId } = workPlace;
  //     const { personalInfo } = userInfo.user;

  //     switch (userType) {
  //       case User.Center: {
  //         body = {
  //           doctorShiftId: +values.shiftId,
  //           centerId,
  //           doctorTimeId: +values.timeId,
  //           patientId: +values.patientId!,
  //           date: values.date,
  //           doctorId: doctor.id,
  //           description: values.description ?? undefined,
  //           serviceId: values.serviceId,
  //         };
  //         break;
  //       }
  //       case User.Patient: {
  //         body = {
  //           doctorShiftId: +values.shiftId,
  //           centerId: +values.centerId,
  //           doctorTimeId: +values.timeId,
  //           patientId: personalInfo.customId,
  //           date: values.date,
  //           doctorId: doctor.id,
  //           description: values.description ?? undefined,
  //           serviceId: values.serviceId,
  //         };
  //         break;
  //       }
  //     }
  //     if (!body) return;

  //     const res = await createReserveTime(body, { signal });
  //     if (!res) return;

  //     const { message } = res;

  //     return message;
  //   },
  //   (message) => {
  //     setFinished(true);
  //     if (typeof message === "string") toast.success(message);

  //     router.replace(`/doctor/${doctor.id}`);
  //   },
  //   (error) => console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error)
  // );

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
        <form className="h-full">{renderStep()}</form>
      </FormProvider>
    </div>
  );
};
