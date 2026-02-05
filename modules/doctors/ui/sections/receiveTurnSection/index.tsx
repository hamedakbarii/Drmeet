"use client";

import { useMemo, useState } from "react";

import { localStorageUtils } from "@/lib/utils/storage";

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
import { ReceiveTurnDataKey } from "@/constants/keys";

interface ReceiveTurnSectionProps {
  doctor: IGetDoctorByIdResponse;
}

export const ReceiveTurnSection = ({ doctor }: ReceiveTurnSectionProps) => {
  const storedFormData = localStorageUtils.getItem(ReceiveTurnDataKey) as
    | any
    | null;
  const { userInfo, centerSettings } = useAppLocalStorageStore((s) => s);
  const useParsizTebShifts = useMemo(
    () =>
      centerSettings?.appointmentType === AppointmentType.ParsizTeb || false,
    [centerSettings]
  );
  const [preservedCenterId, setPreservedCenterId] = useState(0);
  const [stage, setStage] = useState<ReceiveTurnStage>(
    storedFormData && userInfo
      ? ReceiveTurnStage.Confirmation_Stage
      : ReceiveTurnStage.Center_Stage
  );
  const [finished, setFinished] = useState(false);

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
        />
      )}
    </div>
  );
};
