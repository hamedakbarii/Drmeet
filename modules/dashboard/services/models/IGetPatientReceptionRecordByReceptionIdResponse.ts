export interface IGetPatientReceptionRecordByReceptionIdResponse {
  vitalSign?: IVitalSign;
  textLaboratories: ITextLaboratories[];
  prescribeDrugs: IPrescribeDrugs[];
  prescribeLabs: IPrescribeLabs[];
}

export type IVitalSign = {
  height: number;
  weight: number;
  bloodGlucose: number;
  bodyTemperature: number;
  pulse: number;
  triglyceride: number;
  breathingRate: number;
  aroundTheHead: number;
  waist: number;
  bmi: number;
  diasBP: number;
  sysBP: number;
  comment: string;
};

export type ITextLaboratories = {
  title: string;
  values: Record<string, string>;
};

export type IPrescribeDrugs = {
  name: string;
};

export type IPrescribeLabs = {
  name: string;
};
