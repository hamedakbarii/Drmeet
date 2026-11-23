"use client";

import { useMemo, useState } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ParsizTebReceiveTurn } from "./parsizTeb";
import { DrMeetReceiveTurn } from "./drMeet";
import { StageStatus } from "../../components/stageStatus";

import {
  ReceiveTurnStage,
  ReceiveTurnStageLabel,
  AppointmentType,
} from "@/constants/enums";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface ReceiveTurnSectionProps {
  doctor: IGetDoctorByIdResponse;
  isModal?: boolean;
  appointmentType?: AppointmentType;
}

export const ReceiveTurnSection = ({
  doctor,
  isModal,
  appointmentType,
}: ReceiveTurnSectionProps) => {
  const { centerSettings } = useAppLocalStorageStore((s) => s);
  const useParsizTebShifts = useMemo(() => {
    if (appointmentType !== undefined)
      return appointmentType === AppointmentType.ParsizTeb;

    return centerSettings?.appointmentType === AppointmentType.ParsizTeb;
  }, [appointmentType, centerSettings]);
  const [preservedCenterId, setPreservedCenterId] = useState(0);
  const [stage, setStage] = useState<ReceiveTurnStage>(
    ReceiveTurnStage.Center_Stage,
  );
  const [finished, setFinished] = useState(false);

  return (
    <div className="sm:p-2 relative space-y-2">
      <h1 className="text-lg text-center text-gray-700 font-semibold pb-5">
        {ReceiveTurnStageLabel[stage || ReceiveTurnStage.Center_Stage]}
      </h1>

      <StageStatus
        stage={+(stage || ReceiveTurnStage.Center_Stage)}
        finished={finished}
      />

      {useParsizTebShifts ? (
        <ParsizTebReceiveTurn
          preservedCenterId={preservedCenterId}
          doctor={doctor}
          stage={stage}
          onStageChange={setStage}
          onComplete={() => setFinished(true)}
          onCenterChange={setPreservedCenterId}
        />
      ) : (
        <DrMeetReceiveTurn
          preservedCenterId={preservedCenterId}
          doctor={doctor}
          stage={stage}
          onStageChange={setStage}
          onComplete={() => setFinished(true)}
          onCenterChange={setPreservedCenterId}
          isModal={isModal}
        />
      )}
    </div>
  );
};
