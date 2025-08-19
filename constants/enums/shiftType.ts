enum ShiftType {
  Morning,
  Afternoon,
}

enum ShiftTypeString {
  Morning = "Morning",
  Afternoon = "Afternoon",
}

const ShiftTypeLabel = {
  [ShiftType.Morning]: "صبح",
  [ShiftType.Afternoon]: "عصر",
} as const;

type IShiftTypeLabel = (typeof ShiftTypeLabel)[ShiftType];

export { ShiftType, ShiftTypeString, ShiftTypeLabel, type IShiftTypeLabel };
