enum AppointmentType {
  DrMeet,
  ParsizTeb,
}

const LabelAppointmentType = {
  [AppointmentType.DrMeet]: "دکتر میت",
  [AppointmentType.ParsizTeb]: "پارسیزطب",
} as const;

type ILabelAppointmentType = (typeof LabelAppointmentType)[AppointmentType];

export { AppointmentType, LabelAppointmentType, type ILabelAppointmentType };
