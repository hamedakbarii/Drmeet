"use client";

import { useEffect } from "react";
import { GetAllByPortfolio } from "./services";

const Portfolio = () => {
  const params = {
    centerId: 4285,
    doctorId: 4530,
    pageNumber: 1,
    pageSize: 10,
  };
  const allData = GetAllByPortfolio(params);

  useEffect(() => {
    console.log("allData", allData);
  }, [allData]);

  return <div>Portfolio</div>;
};

export default Portfolio;
