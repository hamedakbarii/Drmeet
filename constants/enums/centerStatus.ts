enum CenterStatus {
  Active = 1,
  Disable,
}

const CenterStatusLabel = {
  [CenterStatus.Active]: "فعال",
  [CenterStatus.Disable]: "غیر فعال",
} as const;

type ICenterStatusLabel = (typeof CenterStatusLabel)[CenterStatus];

export { CenterStatus, CenterStatusLabel, type ICenterStatusLabel };
