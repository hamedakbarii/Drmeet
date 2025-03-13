"use client";

import { createContext, useContext, useState } from "react";

import { ActiveCard, ICtxValue } from "./interface";

const CardContext = createContext<ICtxValue | null>(null);

const CardProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeCard, setActiveCard] = useState<ActiveCard>("walletHistory");
  const value: ICtxValue = {
    state: {
      activeCard,
    },
    handlers: {
      setActiveCard,
    },
  };

  return <CardContext.Provider value={value}>{children}</CardContext.Provider>;
};

const useCardContext = () => useContext(CardContext)!;

export { CardProvider, useCardContext };
