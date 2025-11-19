import { IPagination } from "@/constants/types";

export interface IGetPatientVitalSignsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  patientId: number;
  doctorId: number;
  doctorName: string;
  vitalSignDate: string;
  createDate: string;
  Weight: number | null;
  BMI: number | null;
  SysBP: number | null;
  DiasBP: number | null;
  Pulse: number | null;
  BodyTemperature: number | null;
  BloodGlucose: number | null;
  Triglyceride: number | null;
  BreathingRate: number | null;
  AroundTheHead: number | null;
  Waist: number | null;
}
