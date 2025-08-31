"use client";

import { useState } from "react";
import { Tab, Tabs } from "@mui/material";

import { GeneralInfo } from "./generalInfo";

import { CenterInfoTabs } from "@/constants/enums/centerInfoTab";
import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface CenterInfoProps {
  center: IGetCenterByIdResponse;
}

export const CenterInfo = ({ center }: CenterInfoProps) => {
  const [tab, setTab] = useState<CenterInfoTabs>(CenterInfoTabs.GeneralInfo);

  const renderContent = () => {
    switch (tab) {
      case CenterInfoTabs.GeneralInfo:
        return <GeneralInfo center={center} />;
    }
  };

  return (
    <div className="space-y-3">
      <Tabs
        value={tab}
        onChange={(e, v: CenterInfoTabs) => setTab(v)}
        sx={{
          "& .MuiTabs-indicator": {
            display: "flex",
            justifyContent: "center",
            backgroundColor: "transparent",
          },
          "& .MuiTabs-indicatorSpan": {
            maxWidth: 40,
            width: "100%",
            backgroundColor: "#635ee7",
          },
        }}
        TabIndicatorProps={{
          children: <span className="MuiTabs-indicatorSpan" />,
        }}
        textColor="secondary"
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab label="اطلاعات پایه" value={CenterInfoTabs.GeneralInfo} />
        <Tab label="تصویر" value={CenterInfoTabs.Pictures} />
        <Tab label="پزشکان" value={CenterInfoTabs.Doctors} />
        <Tab label="آدرس" value={CenterInfoTabs.Location} />
        <Tab label="بخش" value={CenterInfoTabs.Departments} />
        <Tab label="بیمه" value={CenterInfoTabs.Insurances} />
        <Tab
          label="بیمه تکمیلی"
          value={CenterInfoTabs.SupplementalInsurances}
        />
        <Tab label="خدمات" value={CenterInfoTabs.ServicesAvailable} />
      </Tabs>

      {renderContent()}
    </div>
  );
};
