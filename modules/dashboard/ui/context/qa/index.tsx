"use client";

import { createContext, useContext, useState } from "react";

import { getQA } from "@/modules/dashboard/services";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./interface";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";

const QAContext = createContext<ICtxValue | null>(null);

const QAProvider = ({ children }: { children: React.ReactNode }) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [qaList, setQAList] = useState<IGetQAResponse | null>(null);
  const [selectedQA, setSelectedQA] = useState<
    IGetQAResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [title, setTitle] = useState("");
  const [actions, setActions] = useState({
    add: false,
  });

  const getQAList = async (reset?: boolean) => {
    try {
      if (!workPlace || !workPlace.centerId)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      setIsLoading(true);

      const { centerId } = workPlace;
      const data = await getQA({
        Q: !!title ? title : undefined,
        CenterId: centerId,
        PageNumber: pageNumber,
        PageSize: 10,
      });
      if (!data) return;

      setQAList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_QA_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: { isLoading, qaList, selectedQA, pageNumber, title, actions },
    actions: {
      setTitle,
      setPageNumber,
      setSelectedQA,
      setActions,
    },
    handlers: {
      getQAList,
    },
  };

  return <QAContext value={value}>{children}</QAContext>;
};

const useQACtx = () => useContext(QAContext)!;

export { QAProvider, useQACtx };
