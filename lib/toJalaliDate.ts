export function toJalaliDate(date: Date | string) {
  if (typeof date === "string") date = new Date(date);

  const [dayName, year, monthName] = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    month: "long",
    year: "numeric",
  })
    .format(date)
    .split(" ");

  const [hour, minute] = new Intl.DateTimeFormat("fa-IR", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    timeZone: "GMT",
    timeZoneName: "short",
  })
    .format(date)
    .split(":");

  const [, , day] = new Date(date)
    .toLocaleDateString("fa-IR-u-nu-latn")
    .split("/");

  return {
    day,
    dayName,
    year,
    monthName,
    hour,
    minute,
  };
}
