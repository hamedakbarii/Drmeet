enum OnlineConsultationType {
  /** مشاوره تلفنی*/
  Phone = 1,

  /** مشاوره تصویری */
  Video = 2,

  /** مشاوره متنی */
  Text = 3,

  /** مشاوره صوتی */
  VoiceMessage = 4,

  /** سایر */
  Others = 5,
}

const OnlineConsultationTypeLabel = {
  [OnlineConsultationType.Phone]: "مشاوره تلفنی",
  [OnlineConsultationType.Video]: "مشاوره تصویری",
  [OnlineConsultationType.Text]: "مشاوره متنی",
  [OnlineConsultationType.VoiceMessage]: "مشاوره صوتی",
  [OnlineConsultationType.Others]: "سایر",
} as const;

type IOnlineConsultationTypeLabel =
  (typeof OnlineConsultationTypeLabel)[OnlineConsultationType];

export {
  OnlineConsultationType,
  OnlineConsultationTypeLabel,
  type IOnlineConsultationTypeLabel,
};
