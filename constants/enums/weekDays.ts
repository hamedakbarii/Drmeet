enum WeekDays {
  Saturday = 0,
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
}
const WeekDaysLabel = {
  [WeekDays.Saturday]: "شنبه",
  [WeekDays.Sunday]: "یکشنبه",
  [WeekDays.Monday]: "دوشنبه",
  [WeekDays.Tuesday]: "سه شنبه",
  [WeekDays.Wednesday]: "چهارشنبه",
  [WeekDays.Thursday]: "پنجشنبه",
  [WeekDays.Friday]: "جمعه",
} as const;

type IWeekDaysLabel = (typeof WeekDaysLabel)[WeekDays];

export { WeekDays, WeekDaysLabel, type IWeekDaysLabel };
