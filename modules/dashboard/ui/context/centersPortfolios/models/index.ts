import { customAxios } from "@/config/interceptor";
import { IPagination } from "@/constants/types";

export interface ICenterPortfolioItem {
  id: number;
  title?: string | null;
  centerId?: number;
  centerName?: string | null;
  centerServiceName?: string | null;
  centerDepartmentName?: string | null;
  centerDepartmentSelectedName?: string | null;
  doctorName?: string | null;
  picture?: string | null;
}

export interface ICenterPortfolioGroup {
  centerId: number;
  centerName?: string | null;
  items: ICenterPortfolioItem[];
}

export interface IPortfolioWithCenter extends ICenterPortfolioItem {
  centerId: number;
  centerName?: string | null;
}

interface ICentersPortfoliosPayload {
  list: ICenterPortfolioGroup[];
  pagination: IPagination;
}

interface IGetAllCentersPortfoliosResponse {
  message: string | null;
  errors: string[] | null;
  statusCode: number;
  data: ICentersPortfoliosPayload | null;
}

interface IGetAllCentersPortfoliosParams {
  pageNumber?: number;
  pageSize?: number;
  title?: string;
  center?: string;
  doctor?: string;
}

const getAllCentersPortfolios = async (params?: IGetAllCentersPortfoliosParams) => {
  const res = await customAxios.get<IGetAllCentersPortfoliosResponse>(
    "CenterPortfolio/GetAll",
    { params },
  );

  return res.data;
};

export type {
  ICentersPortfoliosPayload,
  IGetAllCentersPortfoliosParams,
  IGetAllCentersPortfoliosResponse,
};
export { getAllCentersPortfolios };
