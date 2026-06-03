"use client";

import { createContext, useContext, useState } from "react";

import { getQA } from "@/modules/dashboard/services";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./models";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";

const QACtx = createContext<ICtxValue | null>(null);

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
    edit: false,
  });

  const getQAList = async (reset?: boolean) => {
    try {
      if (!workPlace || !workPlace.centerId)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
        );

      setSelectedQA(null);
      setIsLoading(true);

      if (reset) setTitle("");

      const { centerId } = workPlace;
      const data = await getQA({
        Q: !reset ? (!!title ? title : undefined) : undefined,
        CenterId: centerId,
        PageNumber: !reset ? pageNumber : 1,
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
    states: {
      isLoading,
      qaList,
      selectedQA,
      pageNumber,
      title,
      actions,
    },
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

  return <QACtx value={value}>{children}</QACtx>;
};

const useQACtx = () => useContext(QACtx)!;

export { QAProvider, useQACtx };
