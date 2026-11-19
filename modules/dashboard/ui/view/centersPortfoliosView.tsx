import React from "react";
import { CentersPortfoliosProvider } from "../context/centersPortfolios";
import CentersPortfoliosSection from "../sections/centersPortfolios";

const CentersPortfoliosView = () => {
  return (
    <main>
      <CentersPortfoliosProvider>
        <CentersPortfoliosSection />
      </CentersPortfoliosProvider>
    </main>
  );
};

export default CentersPortfoliosView;
