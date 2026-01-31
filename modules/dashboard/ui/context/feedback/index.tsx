"use client";

import { createContext, useContext, useState } from "react";

import { getFeedBack } from "@/modules/dashboard/services";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { ICtxValue } from "./models";
import { IGetFeedBackResponse } from "@/modules/dashboard/services/models/IGetFeedBackResponse";

const FeedbackCtx = createContext<ICtxValue | null>(null);

const FeedbackProvider = ({ children }: { children: React.ReactNode }) => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isLoading, setIsLoading] = useState(false);
  const [feedbackList, setFeedbackList] = useState<IGetFeedBackResponse | null>(
    null
  );
  const [selectedFeedback, setSelectedFeedback] = useState<
    IGetFeedBackResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [title, setTitle] = useState("");
  const [actions, setActions] = useState({
    add: false,
  });

  const getFeedbackList = async (reset?: boolean) => {
    try {
      if (!workPlace || !workPlace.centerId)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (reset) setTitle("");

      setIsLoading(true);

      const { centerId } = workPlace;
      const data = await getFeedBack({
        Q: !reset ? (!!title ? title : undefined) : undefined,
        CenterId: centerId,
        PageNumber: !reset ? pageNumber : 1,
        PageSize: 10,
      });
      if (!data) return;

      setFeedbackList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_QA_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: ICtxValue = {
    states: {
      isLoading,
      feedbackList,
      selectedFeedback,
      pageNumber,
      title,
      actions,
    },
    actions: {
      setTitle,
      setPageNumber,
      setSelectedFeedback,
      setActions,
    },
    handlers: {
      getFeedbackList,
    },
  };

  return <FeedbackCtx value={value}>{children}</FeedbackCtx>;
};

const useFeedbackCtx = () => useContext(FeedbackCtx)!;

export { FeedbackProvider, useFeedbackCtx };
