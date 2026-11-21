import React from "react";
import { CentersPortfoliosProvider } from "../context/centersPortfolios";
import CentersPortfoliosSection from "../sections/centersPortfolios";

const CentersPortfoliosView = () => {
  return (
    <div className="min-h-[calc(100vh-85px)] w-full">
      <CentersPortfoliosProvider>
        <CentersPortfoliosSection />
      </CentersPortfoliosProvider>
    </div>
  );
};

export default CentersPortfoliosView;
