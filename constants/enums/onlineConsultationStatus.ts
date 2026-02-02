/**
 * وضعیت مشاوره آنلاین
 */
enum OnlineConsultationStatus {
  /**
   * نامشخص
   */
  None = 0,

  /**
   * قابل رزرو
   */
  Open = 1,

  /**
   * در حال انجام
   */
  InProgress = 4,
  /**
   * انجام شده
   */
  Completed = 8,

  /**
   * لغو شده
   */
  Cancelled = 16,
}

const OnlineConsultationStatusLabel = {
  [OnlineConsultationStatus.None]: "نامشخص",
  [OnlineConsultationStatus.Open]: "قابل رزرو",
  [OnlineConsultationStatus.InProgress]: "در حال انجام",
  [OnlineConsultationStatus.Completed]: "انجام شده",
  [OnlineConsultationStatus.Cancelled]: "لغو شده",
} as const;

type IOnlineConsultationStatusLabel =
  (typeof OnlineConsultationStatusLabel)[OnlineConsultationStatus];

export {
  OnlineConsultationStatus,
  OnlineConsultationStatusLabel,
  type IOnlineConsultationStatusLabel,
};
