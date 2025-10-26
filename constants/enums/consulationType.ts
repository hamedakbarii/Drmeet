enum ConsultationType {
  Phone = 1,
  Video,
  Text,
  VoiceMessage,
}

const ConsultationTypeLabel = {
  [ConsultationType.Phone]: "تلفنی",
  [ConsultationType.Video]: "تصویری",
  [ConsultationType.Text]: "متنی",
  [ConsultationType.VoiceMessage]: "پیام صوتی",
} as const;

type IConsultationTypeLabel = (typeof ConsultationTypeLabel)[ConsultationType];

export { ConsultationType, ConsultationTypeLabel, type IConsultationTypeLabel };
