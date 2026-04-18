// ==================== انواع حساب ====================
export enum BankAccountType {
  Loan = 1,        // قرض‌الحسنه
  Current = 2,     // جاری
  Sharing = 3,     // تسهیمی
}

// ==================== طبقه‌بندی حساب ====================
export enum BankAccountClassification {
  Commercial = 1,      // تجاری
  NonCommercial = 2,   // غیر تجاری
}

// ==================== اینترفیس دریافتی (GET Response) ====================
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

// ==================== اینترفیس ویرایش (PUT Request) ====================
export interface IUpdateBankAccountRequest {
  id: number;
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: BankAccountType;
  branch: string;
  accountClassification: BankAccountClassification;
  centerId: number;
}

// ==================== اینترفیس ایجاد (POST Request) ====================
export interface ICreateBankAccountRequest {
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: BankAccountType;
  branch?: string;
  accountClassification: BankAccountClassification;
  centerId: number;
  status?: boolean; // اختیاری، پیش‌فرض true
}

// ==================== اینترفیس پاسخ API ====================
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

// ==================== اینترفیس صفحه‌بندی ====================
export interface IPagination {
  totalCount: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}

// ==================== اینترفیس لیست با صفحه‌بندی ====================
export interface IBankAccountListResponse {
  list: IBankAccount[];
  pagination: IPagination;
}

// ==================== فیلتر دریافت حساب‌ها ====================
export interface IGetBankAccountsFilter {
  CenterId: number;
  PageNumber?: number;
  PageSize?: number;
  SearchTerm?: string;
  AccountTypeId?: BankAccountType;
  Status?: boolean;
}
//=======================================//
export interface IDeleteBankAccountRequest {
    CenterBankId : string ; 
    CenterId : string ;
}
//=====================================//
export interface IUpdateBankAccountStatus {
  centerId: number,
  centerBankId: number ,
  status: boolean
}