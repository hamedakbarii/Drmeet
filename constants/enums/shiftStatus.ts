enum ShiftStatus {
  None = 0,
  Open,
  Booked,
  InProgress = 4,
  Completed = 8,
  Cancelled = 16,
}

const ShiftStatusLabels = {
  [ShiftStatus.None]: {
    label: "نامشخص",
    color: "inherit",
  },
  [ShiftStatus.Open]: {
    label: "باز",
    color: "success",
  },
  [ShiftStatus.Booked]: {
    label: "رزرو شده",
    color: "secondary",
  },
  [ShiftStatus.InProgress]: {
    label: "درحال انجام",
    color: "warning",
  },
  [ShiftStatus.Completed]: {
    label: "انجام شده",
    color: "success",
  },
  [ShiftStatus.Cancelled]: {
    label: "لغو شده",
    color: "error",
  },
} as const;

type IShiftStatusLabels = (typeof ShiftStatusLabels)[ShiftStatus];

export { ShiftStatus, ShiftStatusLabels, type IShiftStatusLabels };
