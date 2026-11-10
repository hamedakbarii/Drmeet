import { IGetCenterPicturesResponse } from "@/modules/dashboard/services/models/IGetCenterPicturesResponse";

// انواع حساب (BankAccountType)
export enum BankAccountType {
  Loan = 1,
  Current = 2,
  Sharing = 3,
}

// طبقه‌بندی حساب (BankAccountClassification)
export enum BankAccountClassification {
  Commercial = 1,
  NonCommercial = 2,
}

export interface IBankAccount {
  id: number;
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: number;
  branch: string;
  accountClassification: number;
  centerId: number;
  status: boolean;
}

export interface IPagination {
  totalCount: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}

export interface IApiResponse {
  list: IBankAccount[];
  pagination: IPagination;
}

export type CenterPicture = Omit<
  IGetCenterPicturesResponse["user"]["picture"][number],
  "pictureId"
> & {
  id: number;
  pictureExtension: string;
};

export interface AddPictureModalProps {
  onClose: () => void;
  onSuccess?: () => void;
  onAdd?: any;
  centerId?: number | null;
}
