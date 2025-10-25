enum User {
  None,
  Doctor,
  Patient,
  Center,
  Admin,
}

const UserLabel = {
  [User.None]: "نامشخص",
  [User.Center]: "مرکز",
  [User.Admin]: "ادمین",
  [User.Doctor]: "پزشک",
  [User.Patient]: "بیمار",
} as const;

type IUserLabel = (typeof UserLabel)[User];

export { User, UserLabel, type IUserLabel };
