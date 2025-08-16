enum ShiftType {
  Morning,
  Afternoon,
}

const ShiftTypeLabel = {
  [ShiftType.Morning]: "صبح",
  [ShiftType.Afternoon]: "عصر",
} as const;

type IShiftTypeLabel = (typeof ShiftTypeLabel)[ShiftType];

export { ShiftType, ShiftTypeLabel, type IShiftTypeLabel };
