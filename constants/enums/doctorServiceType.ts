/**
 * نوع خدمات پزشک
 */
enum DoctorServiceType {
  /** نامشخص */
  Others,

  /** ویزیت حضوری */
  InPerson,

  /** مشاوره متنی */
  TextConsultation,

  /**  مشاوره تلفنی */
  CallConsultation,

  /**  مشاوره ویدیویی */
  VideoConsultation,
}

/**
 * عناوین نوع خدمات پزشک
 */
const DoctorServiceTypeLabel = {
  [DoctorServiceType.Others]: "نامشخص",
  [DoctorServiceType.InPerson]: "ویزیت حضوری",
  [DoctorServiceType.CallConsultation]: "مشاوره تلفنی",
  [DoctorServiceType.TextConsultation]: "مشاوره متنی",
  [DoctorServiceType.VideoConsultation]: "مشاوره ویدیویی",
} as const;

type IDoctorServiceTypeLabel =
  (typeof DoctorServiceTypeLabel)[DoctorServiceType];

export {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  type IDoctorServiceTypeLabel,
};
