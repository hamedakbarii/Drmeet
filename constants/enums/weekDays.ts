enum WeekDays {
  Saturday,
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
}
const WeekDaysLabel = {
  [WeekDays.Saturday]: "شنبه",
  [WeekDays.Sunday]: "یکشنبه",
  [WeekDays.Monday]: "دوشنبه",
  [WeekDays.Tuesday]: "سه شنبه",
  [WeekDays.Wednesday]: "چهارشنبه",
  [WeekDays.Thursday]: "پنجشنبه",
} as const;

type IWeekDaysLabel = (typeof WeekDaysLabel)[WeekDays];

export { WeekDays, WeekDaysLabel, type IWeekDaysLabel };
