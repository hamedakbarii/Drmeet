import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { getAllCentersPortfolios } from "./models";

interface ICtxValue {
  states: { centers: any };
  actions: { setCenters: Dispatch<SetStateAction<any>> };
  handlers: { fetchAllCentersPortfolios: () => void };
}

const CentersPortfoliosContext = createContext<null | ICtxValue>(null);

const CentersPortfoliosProvider = async ({
  children,
}: {
  children: ReactNode;
}) => {
  const [centers, setCenters] = useState();

  const fetchAllCentersPortfolios = async () => {
    const data = await getAllCentersPortfolios();
    console.log(data);
  };

  const values: ICtxValue = {
    states: { centers },
    actions: { setCenters },
    handlers: {
      fetchAllCentersPortfolios,
    },
  };

  return (
    <CentersPortfoliosContext value={values}>
      {children}
    </CentersPortfoliosContext>
  );
};

export { CentersPortfoliosProvider };
