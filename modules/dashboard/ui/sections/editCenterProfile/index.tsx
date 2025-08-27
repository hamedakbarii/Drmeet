"use client";

import { Tab, Tabs } from "@mui/material";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { GeneralInfoForm } from "./generalInfoForm";

import { CenterProfile } from "@/constants/enums/centerProfile";
import { CenterServicesForm } from "./centerServicesForm";
import { CenterServicesProvider } from "../../context/centerServices";

export const EditCenterProfileSection = () => {
  const {
    states: { tab },
    actions: { setTab },
  } = useEditCenterProfileCtx();

  const renderContent = () => {
    switch (tab) {
      case CenterProfile.GeneralInfo:
        return <GeneralInfoForm />;

      case CenterProfile.CenterServices:
        return (
          <CenterServicesProvider>
            <CenterServicesForm />
          </CenterServicesProvider>
        );

      default:
        return (
          <div className="w-full h-full flex text-center justify-center">
            گزینه‌ای را انتخاب کنید
          </div>
        );
    }
  };

  return (
    <section className="p-2 h-full w-full space-y-4">
      <Tabs
        value={tab}
        onChange={(e, v: CenterProfile) => setTab(v)}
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
        <Tab label="اطلاعات پایه" value={CenterProfile.GeneralInfo} />
        <Tab label="تصویر" value={CenterProfile.Picture} />
        <Tab label="آدرس" value={CenterProfile.CenterLocation} />
        <Tab label="بخش" value={CenterProfile.CenterDepartment} />
        <Tab label="بیمه" value={CenterProfile.ContractedBasicInsurances} />
        <Tab label="بیمه تکمیلی" value={CenterProfile.SupplementInsurances} />
        <Tab label="خدمات" value={CenterProfile.CenterServices} />
        <Tab label="لایسنس" value={CenterProfile.Licences} />
      </Tabs>

      {renderContent()}
    </section>
  );
};
