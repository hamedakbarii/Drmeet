enum AppointmentType {
  DrMeet,
  ParsizTeb,
}

const AppointmentTypeLabel = {
  [AppointmentType.DrMeet]: "دکتر میت",
  [AppointmentType.ParsizTeb]: "پارسیزطب",
} as const;

type IAppointmentTypeLabel = (typeof AppointmentTypeLabel)[AppointmentType];

export { AppointmentType, AppointmentTypeLabel, type IAppointmentTypeLabel };
