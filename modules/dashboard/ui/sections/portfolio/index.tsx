import { getUserType } from "@/app/_actions/getUserType";
import { User } from "@/constants/enums";
import React from "react";
import { CenterPortfolio } from "./components/centerPortfolio";

const PortfolioSection = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Center:
      return <CenterPortfolio />;
  }
};

export default PortfolioSection;
