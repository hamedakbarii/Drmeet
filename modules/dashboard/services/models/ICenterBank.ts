import { IPagination } from "@/constants/types";

export interface ICenterBank {
  id: number;
  centerId: number;
  centerName: string;
  bankName: string;
  accountNumber: string;
  cardNumber: string;
  iban: string;
  status: number;
  createdAt: string;
}
export interface IGetCenterBanksResponse {
  list: ICenterBank[];
  pagination: IPagination;
}