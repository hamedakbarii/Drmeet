enum CenterStatus {
  Unknown = 0,
  Active,
  Disable,
  Banned,
}
const CenterStatusLabel = {
  [CenterStatus.Unknown]: "نامشخص",
  [CenterStatus.Active]: "فعال",
  [CenterStatus.Disable]: "غیر فعال",
  [CenterStatus.Banned]: "ممنوعه",
} as const;

type ICenterStatusLabel = (typeof CenterStatusLabel)[CenterStatus];

export { CenterStatus, CenterStatusLabel, type ICenterStatusLabel };
