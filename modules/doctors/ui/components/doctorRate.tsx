"use client";

import { updateDoctorRate } from "@/common/services";
import { Stars } from "@/common/ui/stars";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface DoctorRateProps {
  doctorId: string;
  score: IGetDoctorByIdResponse["score"];
}

export const DoctorRate = ({ doctorId, score }: DoctorRateProps) => {
  const submitRate = async (rate: number, signal: AbortSignal) => {
    await updateDoctorRate({ doctorId: doctorId, rate }, { signal });
  };

  return <Stars defaultRate={score.average || 0} onUpdateRate={submitRate} />;
};
