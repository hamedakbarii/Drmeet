"use client";

import { Tab, Tabs } from "@mui/material";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { GeneralInfoForm } from "./generalInfoForm";
import { ServicesForm } from "./servicesForm";
import { DepartmentForm } from "./departmentForm";
import { PictureForm } from "./pictureForm";
import { LocationForm } from "./locationForm";
import { AvailableServicesProvider } from "../../context/availableServices";
import { InsurancesProvider } from "../../context/insurances";
import { InsuranceForm } from "./insuranceForm";
import { SupplementalInsuranceForm } from "./supplementalInsuranceForm";

import { CenterProfile } from "@/constants/enums/centerProfile";

export const EditCenterProfileSection = () => {
  const {
    states: { tab, isLoading },
    actions: { setTab },
  } = useEditCenterProfileCtx();

  const renderContent = () => {
    switch (tab) {
      case CenterProfile.GeneralInfo:
        return <GeneralInfoForm />;

      case CenterProfile.Picture:
        return <PictureForm />;

      case CenterProfile.Location:
        return <LocationForm />;

      case CenterProfile.Department:
        return <DepartmentForm />;

      case CenterProfile.Insurances:
        return (
          <InsurancesProvider>
            <InsuranceForm />
          </InsurancesProvider>
        );

      case CenterProfile.SupplementInsurances:
        return (
          <InsurancesProvider>
            <SupplementalInsuranceForm />
          </InsurancesProvider>
        );

      case CenterProfile.Services:
        return (
          <AvailableServicesProvider>
            <ServicesForm />
          </AvailableServicesProvider>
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
        <Tab
          disabled={isLoading}
          label="اطلاعات پایه"
          value={CenterProfile.GeneralInfo}
        />
        <Tab disabled={isLoading} label="تصویر" value={CenterProfile.Picture} />
        <Tab disabled={isLoading} label="آدرس" value={CenterProfile.Location} />
        <Tab
          disabled={isLoading}
          label="بخش"
          value={CenterProfile.Department}
        />
        <Tab
          disabled={isLoading}
          label="بیمه"
          value={CenterProfile.Insurances}
        />
        <Tab
          disabled={isLoading}
          label="بیمه تکمیلی"
          value={CenterProfile.SupplementInsurances}
        />
        <Tab
          disabled={isLoading}
          label="خدمات"
          value={CenterProfile.Services}
        />
        <Tab
          disabled={isLoading}
          label="لایسنس"
          value={CenterProfile.Licences}
        />
      </Tabs>

      {renderContent()}
    </section>
  );
};
