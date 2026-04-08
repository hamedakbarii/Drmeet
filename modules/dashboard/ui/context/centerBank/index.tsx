// modules/dashboard/ui/sections/centerBank/context/centerBank.tsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { getCenterBanks } from "@/modules/dashboard/services";
import { ICenterBank } from "@/modules/dashboard/services/models/ICenterBank";

interface ICenterBanksResponse {
  list: ICenterBank[];
  pagination: {
    pageNumber: number;
    pageSize: number;
    totalPages: number;
    totalCount: number;
  };
}

interface ICtxValue {
  states: {
    isLoading: boolean;
    banksList: ICenterBanksResponse | null;
    pageNumber: number;
  };
  actions: {
    setPageNumber: (page: number) => void;
  };
}

const CenterBanksCtx = createContext<ICtxValue | null>(null);

const CenterBanksProvider = ({ children }: { children: React.ReactNode }) => {
  const [banksList, setBanksList] = useState<ICenterBanksResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ استفاده از useEffect مستقیم به جای useAbortableCall
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      console.log("Fetching data for page:", pageNumber); // 🔍 Debug
      
      try {
        const data = await getCenterBanks({
          PageNumber: pageNumber,
          PageSize: 10,
        });
        
        console.log("Response received:", data); // 🔍 Debug
        
        if (data?.data) {
          setBanksList(data.data);
        }
      } catch (error) {
        console.error("Error fetching banks:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [pageNumber]);

  const value: ICtxValue = {
    states: {
      isLoading,
      banksList,
      pageNumber,
    },
    actions: {
      setPageNumber,
    },
  };

  return <CenterBanksCtx value={value}>{children}</CenterBanksCtx>;
};

const useCentersBankCtx = () => {
  const ctx = useContext(CenterBanksCtx);
  if (!ctx)
    throw new Error(
      `useCentersBankCtx must be used within CenterBanksProvider`
    );
  return ctx;
};

export { CenterBanksProvider, useCentersBankCtx };