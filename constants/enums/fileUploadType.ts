enum FileUploadType {
  Profile,
  Patient,
  Signature,
  Banner,
  Blogs,
  Documents,
  Reports,
  Center,
  Insurance,
}

const FileUploadTypeLabel = {
  [FileUploadType.Profile]: "پروفایل",
  [FileUploadType.Patient]: "بیمار",
  [FileUploadType.Signature]: "امضا",
  [FileUploadType.Banner]: "بنر",
  [FileUploadType.Blogs]: "مقالات",
  [FileUploadType.Documents]: "اسناد",
  [FileUploadType.Reports]: "گزارشات",
  [FileUploadType.Center]: "مرکز",
  [FileUploadType.Insurance]: "بیمه",
} as const;

const FileUploadTypeLength = Object.keys(FileUploadType).filter((k) =>
  isNaN(Number(k))
).length;

type IFileUploadTypeLabel = (typeof FileUploadTypeLabel)[FileUploadType];

export {
  FileUploadType,
  FileUploadTypeLabel,
  type IFileUploadTypeLabel,
  FileUploadTypeLength,
};
