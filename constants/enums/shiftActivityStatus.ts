enum ShiftActivityStatus {
  None= -1,
  Active,
  NotActive,
}

const ShiftActivityStatusLabels = {
  [ShiftActivityStatus.None]: {
    label: "نامشخص",
    color: "inherit",
  },
  [ShiftActivityStatus.Active]: {
    label: "فعال",
    color: "success",
  },
  [ShiftActivityStatus.NotActive]: {
    label: "غیر فعال",
    color: "error",
  },
} as const;

type IShiftActivityStatusLabels =
  (typeof ShiftActivityStatusLabels)[ShiftActivityStatus];

export {
  ShiftActivityStatus,
  ShiftActivityStatusLabels,
  type IShiftActivityStatusLabels,
};
