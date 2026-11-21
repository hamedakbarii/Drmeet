import { customAxios } from "@/config/interceptor";
import { IPagination } from "@/constants/types";

export interface ICenterPortfolioItem {
  id: number;
  title: string;
  centerId: number;
  centerName?: string | null;
  centerDepartmentSelectedId?: number | null;
  centerDepartmentSelectedName?: string | null;
  doctorId?: number | null;
  doctorName?: string | null;
  picture?: string | null;
  centerServiceName?: string | null;
}

interface ICentersPortfoliosPayload {
  list: ICenterPortfolioItem[];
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
