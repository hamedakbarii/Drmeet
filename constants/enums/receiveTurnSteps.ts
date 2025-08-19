enum ReceiveTurnStage {
  Center_Stage,
  DateTime_Stage,
  Confirmation_Stage,
}

const ReceiveTurnStageLabel = {
  [ReceiveTurnStage.Center_Stage]: "مرکز مورد نظر خود را انتخاب کنید",
  [ReceiveTurnStage.DateTime_Stage]: "تاریخ و زمان پذیرش خود را انتخاب کنید",
  [ReceiveTurnStage.Confirmation_Stage]: "نوبت خود را نهایی کنید",
};

export { ReceiveTurnStage, ReceiveTurnStageLabel };
