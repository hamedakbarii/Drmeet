enum AppType {
  ParsizTeb,
  DrMeet,
}

const AppTypeLabel = {
  [AppType.DrMeet]: "دکتر میت",
  [AppType.ParsizTeb]: "پارسیزطب",
} as const;

type IAppTypeLabel = (typeof AppTypeLabel)[AppType];

export { AppType, AppTypeLabel, type IAppTypeLabel };
