/**
 * نوع خدمات پزشک
 */

enum DoctorServiceType {
  /** نامشخص */
  Others,

  /** ویزیت حضوری */
  InPerson,

  /** مشاوره */
  Consultation,
}

const DoctorServiceTypeLabel = {
  [DoctorServiceType.Others]: "نامشخص",

  [DoctorServiceType.InPerson]: "ویزیت حضوری",

  [DoctorServiceType.Consultation]: "مشاوره",
} as const;

type IDoctorServiceTypeLabel =
  (typeof DoctorServiceTypeLabel)[DoctorServiceType];

export {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  type IDoctorServiceTypeLabel,
};
