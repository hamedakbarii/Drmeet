"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { IPagination } from "@/constants/types";
import {
  getAllCentersPortfolios,
  ICenterPortfolioGroup,
  IGetAllCentersPortfoliosParams,
} from "./models";

const defaultPagination: IPagination = {
  totalCount: 0,
  totalPages: 0,
  pageNumber: 1,
  pageSize: 50,
};

interface ICtxValue {
  states: {
    portfolios: ICenterPortfolioGroup[];
    pagination: IPagination;
    loading: boolean;
    error: string | null;
  };
  actions: {
    setPortfolios: Dispatch<SetStateAction<ICenterPortfolioGroup[]>>;
  };
  handlers: {
    fetchAllCentersPortfolios: (
      params?: IGetAllCentersPortfoliosParams,
    ) => Promise<void>;
  };
}

const CentersPortfoliosContext = createContext<null | ICtxValue>(null);

const CentersPortfoliosProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [portfolios, setPortfolios] = useState<ICenterPortfolioGroup[]>([]);
  const [pagination, setPagination] = useState<IPagination>(defaultPagination);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllCentersPortfolios = useCallback(
    async (params: IGetAllCentersPortfoliosParams = {}) => {
      const pageNumber = params.pageNumber ?? 1;
      const pageSize = params.pageSize ?? 50;

      try {
        setLoading(true);
        setError(null);

        const res = await getAllCentersPortfolios({
          pageNumber,
          pageSize,
          title: params.title,
          center: params.center,
          doctor: params.doctor,
        });

        if (res?.statusCode && res.statusCode >= 400) {
          throw new Error(res.message ?? "خطا در دریافت نمونه کارها");
        }

        setPortfolios(res?.data?.list ?? []);
        setPagination(
          res?.data?.pagination ?? {
            ...defaultPagination,
            pageNumber,
            pageSize,
          },
        );
      } catch (err) {
        console.error("FETCH_CENTERS_PORTFOLIOS_ERROR:", err);
        setPortfolios([]);
        setPagination({
          ...defaultPagination,
          pageNumber,
          pageSize,
        });
        setError("دریافت نمونه کارها با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const values = useMemo<ICtxValue>(
    () => ({
      states: { portfolios, pagination, loading, error },
      actions: { setPortfolios },
      handlers: { fetchAllCentersPortfolios },
    }),
    [portfolios, pagination, loading, error, fetchAllCentersPortfolios],
  );

  return (
    <CentersPortfoliosContext value={values}>
      {children}
    </CentersPortfoliosContext>
  );
};

const useCentersPortfolios = () => {
  const ctx = useContext(CentersPortfoliosContext);

  if (!ctx) {
    throw new Error(
      "useCentersPortfolios must be used within CentersPortfoliosProvider",
    );
  }

  return ctx;
};

export { CentersPortfoliosProvider, useCentersPortfolios };
