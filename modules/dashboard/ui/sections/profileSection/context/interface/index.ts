import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  state: { activeCard: ActiveCard };
  handlers: {
    setActiveCard: Dispatch<SetStateAction<ActiveCard>>;
  };
}

export type ActiveCard =
  | "walletHistory"
  | "visitHistory"
  | "glucoseHistory"
  | "bloodPressure";
