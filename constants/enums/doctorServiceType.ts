/**
 * نوع خدمات پزشک
 */

enum DoctorServiceType {
  /** نامشخص */
  Others,

  /** ویزیت حضوری */
  InPerson,

  /**  مشاوره تلفنی */
  CallConsultation,

  /** مشاوره متنی */
  TextConsultation,
}

const DoctorServiceTypeLabel = {
  [DoctorServiceType.Others]: "نامشخص",
  [DoctorServiceType.InPerson]: "ویزیت حضوری",
  [DoctorServiceType.CallConsultation]: "مشاوره تلفنی",
  [DoctorServiceType.TextConsultation]: "مشاوره متنی",
} as const;

type IDoctorServiceTypeLabel =
  (typeof DoctorServiceTypeLabel)[DoctorServiceType];

export {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  type IDoctorServiceTypeLabel,
};
